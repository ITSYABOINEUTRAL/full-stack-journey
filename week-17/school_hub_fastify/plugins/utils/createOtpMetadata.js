"use strict";

const fp = require("fastify-plugin");

// the use of fastify-plugin is required to be able
// to export the decorators to the outer scope

module.exports = fp(async function (fastify, opts) {
  fastify.decorate("createOtpMetadata", function (otp = fastify.generateOtp()) {
    const now = new Date().toISOString();
    return {
      otp,
      is_verified: false,
      time_sent: now,
      time_updated: now
    };
  });
});
