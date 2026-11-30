"use strict";

const fp = require("fastify-plugin");
const bcrypt = require("bcryptjs");

module.exports = fp(async function (fastify) {
  fastify.decorate("loginUser", async function (req, reply) {
    try {
      const { email, password } = req.body ?? {};

      if (!email || !password || !email.trim()) {
        return reply.code(400).send({
          message: "email and password are required"
        });
      }

      const normalisedEmail = email.trim().toLowerCase();

      // Explicitly request the password because select is false.
      const user = await fastify
        .appDataSource()
        .getRepository("User")
        .findOne({
          where: {
            email: normalisedEmail
          },

          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
            avatar: true,
            isActive: true,
            createdAt: true,
            password: true
          }
        });

      // Verify the submitted password against the bcrypt hash.
      const passwordOk = user && (await bcrypt.compare(password, user.password));

      if (!passwordOk) {
        return reply.code(401).send({
          message: "Invalid email or password"
        });
      }

      if (!user.isActive) {
        return reply.code(403).send({
          message: "This account has been deactivated"
        });
      }

      return reply.send({
        token: fastify.signToken(user),
        user: fastify.toPublicUser(user)
      });
    } catch (error) {
      req.log.error({ err: error }, "Login error:");

      return reply.code(500).send({
        message: "Something went wrong while logging in"
      });
    }
  });
});
