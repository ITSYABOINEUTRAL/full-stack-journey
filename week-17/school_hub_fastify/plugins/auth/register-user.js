"use strict";

const fp = require("fastify-plugin");
const bcrypt = require("bcryptjs");

module.exports = fp(async function (fastify) {
  fastify.decorate("registerUser", async function (req, reply) {
    try {
      const { fullName, email, password } = req.body ?? {};

      if (!fullName || !email || !password) {
        return reply.code(400).send({
          message: "fullName, email and password are required"
        });
      }

      if (password.length < 8) {
        return reply.code(400).send({
          message: "Password must be at least 8 characters"
        });
      }

      const normalisedEmail = email.trim().toLowerCase();

      if (!normalisedEmail) {
        return reply.code(400).send({
          message: "A valid email is required"
        });
      }

      // A real account already owns this email.
      if (await fastify.userExists(normalisedEmail)) {
        return reply.code(409).send({
          message: "Email is already registered"
        });
      }

      // Hash the password now so the pending row never holds plaintext.
      const hashedPassword = await bcrypt.hash(password, 10);

      // 1) GENERATE the code (and its reg_metadata shape).
      const reg_metadata = fastify.createOtpMetadata();
      const otp = reg_metadata.otp;

      // 2) PERSIST it. Upsert by email: a repeat signup for the same email
      //    replaces the old pending row with a fresh code.
      await fastify.appDataSource().getRepository("Registration").upsert(
        {
          fullName: fullName.trim(),
          email: normalisedEmail,
          password: hashedPassword,
          reg_metadata
        },
        ["email"]
      );

      // 3) SEND it (or log to the console in dev).
      const { delivered } = await fastify.sendOtpEmail(normalisedEmail, otp);

      return reply.code(200).send({
        message: "A verification code has been sent to your email",
        email: normalisedEmail,
        ...(!delivered && process.env.NODE_ENV !== "production" ? { devCode: otp } : {})
      });
    } catch (error) {
      req.log.error({ err: error }, "Signup (request OTP) error:");

      return reply.code(500).send({
        message: "Something went wrong while starting registration"
      });
    }
  });
});
