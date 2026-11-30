"use strict";

const fp = require("fastify-plugin");

// the use of fastify-plugin is required to be able
// to export the decorators to the outer scope

const OTP_TTL_MINUTES = Number(process.env.OTP_TTL_MINUTES) || 10;

module.exports = fp(async function (fastify, opts) {
  fastify.decorate("isExpired", function (meta) {
    const sentMs = new Date(meta.time_sent).getTime();
    return Date.now() > sentMs + OTP_TTL_MINUTES * 60 * 1000;
  });
});
