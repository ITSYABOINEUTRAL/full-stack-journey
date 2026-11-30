"use strict";

const fp = require("fastify-plugin");

// the use of fastify-plugin is required to be able
// to export the decorators to the outer scope

module.exports = fp(async function (fastify, opts) {
  fastify.decorate("verifyOtp", function (meta, code) {
    if (!meta) return { valid: false, reason: "missing" };
    if (fastify.isExpired(meta)) return { valid: false, reason: "expired" };
    if (Number(code) !== Number(meta.otp)) {
      return { valid: false, reason: "invalid" };
    }
    return { valid: true, reason: null };
  });
});
