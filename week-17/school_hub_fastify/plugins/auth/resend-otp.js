"use strict";

const fp = require("fastify-plugin");

module.exports = fp(async function (fastify) {
  fastify.decorate("resendOtp", async function (req, reply) {
    try {
      const { email } = req.body ?? {};

      if (!email) {
        return reply.code(400).send({
          message: "email is required"
        });
      }

      const normalisedEmail = email.trim().toLowerCase();

      const otp = await fastify.appDataSource().transaction(async (manager) => {
        const registrations = manager.getRepository("Registration");
        const registration = await registrations.findOne({
          where: { email: normalisedEmail },
          lock: { mode: "pessimistic_write" }
        });
        if (!registration) return undefined;
        registration.reg_metadata = fastify.refreshOtpMetadata(registration.reg_metadata);
        await registrations.save(registration);
        return registration.reg_metadata.otp;
      });

      if (otp === undefined) {
        return reply.code(400).send({
          message: "No pending registration found. Please sign up again."
        });
      }

      const { delivered } = await fastify.sendOtpEmail(normalisedEmail, otp);

      return reply.code(200).send({
        message: "A new verification code has been sent",
        email: normalisedEmail,
        ...(!delivered && process.env.NODE_ENV !== "production" ? { devCode: otp } : {})
      });
    } catch (error) {
      req.log.error({ err: error }, "Resend OTP error:");

      return reply.code(500).send({
        message: "Something went wrong while resending the code"
      });
    }
  });
});
