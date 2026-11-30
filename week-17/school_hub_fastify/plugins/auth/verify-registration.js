"use strict";

const fp = require("fastify-plugin");
const DEFAULT_AVATARS = {
  student: "https://res.cloudinary.com/db8mcyukl/image/upload/v1782897101/Passport_Photograph_w5ezww.jpg",

  teacher: "https://res.cloudinary.com/db8mcyukl/image/upload/v1757170438/arcana/profile_pictures/ernmnr5yr42bdhsyycwo.webp"
};

// Human-readable message for each verifyOtp() failure reason.
const OTP_FAIL_MESSAGE = {
  missing: "No pending registration found. Please sign up again.",
  expired: "This code has expired. Please request a new one.",
  invalid: "Invalid code."
};

module.exports = fp(async function (fastify) {
  fastify.decorate("verifyRegistration", async function (req, reply) {
    try {
      const { email, code } = req.body ?? {};

      if (!email || !code) {
        return reply.code(400).send({
          message: "email and code are required"
        });
      }

      const normalisedEmail = email.trim().toLowerCase();

      const result = await fastify.appDataSource().transaction(async (manager) => {
        const registrations = manager.getRepository("Registration");
        const users = manager.getRepository("User");
        const registration = await registrations.findOne({
          where: { email: normalisedEmail },
          lock: { mode: "pessimistic_write" }
        });

        // VERIFY using the reusable helper. It checks presence, expiry and
        // the code itself, and tells us which one failed.
        const { valid, reason } = fastify.verifyOtp(registration?.reg_metadata, code);

        if (!valid) {
          // Expired codes are cleared so a stale row can't linger.
          if (reason === "expired" && registration) {
            await registrations.remove(registration);
          }
          return { status: 400, message: OTP_FAIL_MESSAGE[reason] || "Invalid code." };
        }

        // Guard against a race: a User with this email may have appeared.
        if (await fastify.userExists(normalisedEmail, users)) {
          await registrations.remove(registration);
          return { status: 409, message: "Email is already registered" };
        }

        // CREATE the user. The password is already hashed, so store as-is.
        // Carry an audit copy of reg_metadata onto the user: same code and
        // time_sent, now verified.
        const role = "student";

        const user = users.create({
          fullName: registration.fullName,
          email: registration.email,
          password: registration.password,
          role,
          avatar: DEFAULT_AVATARS[role],
          reg_metadata: {
            ...registration.reg_metadata,
            is_verified: true,
            time_updated: new Date().toISOString()
          }
        });

        const savedUser = await users.save(user);

        // The pending registration has done its job.
        await registrations.remove(registration);

        return { savedUser, token: fastify.signToken(savedUser) };
      });

      if (result.status) return reply.code(result.status).send({ message: result.message });

      return reply.code(201).send({
        token: result.token,
        user: fastify.toPublicUser(result.savedUser)
      });
    } catch (error) {
      req.log.error({ err: error }, "OTP verification error:");

      return reply.code(500).send({
        message: "Something went wrong while verifying the code"
      });
    }
  });
});
