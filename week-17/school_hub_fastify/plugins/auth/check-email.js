"use strict";

const fp = require("fastify-plugin");

module.exports = fp(async function (fastify) {
  fastify.decorate("checkEmail", async function (req, reply) {
    try {
      const { email } = req.body ?? {};

      if (!email) {
        return reply.code(400).send({
          message: "Email is required"
        });
      }

      const exists = await fastify.userExists(email.trim().toLowerCase());

      return reply.code(200).send(exists);
    } catch (error) {
      req.log.error({ err: error }, "Error checking email:");

      return reply.code(500).send({
        message: "Something went wrong while checking the email"
      });
    }
  });
});
