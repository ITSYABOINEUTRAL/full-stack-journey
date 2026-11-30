"use strict";

const fp = require("fastify-plugin");
const crypto = require("crypto");

// the use of fastify-plugin is required to be able
// to export the decorators to the outer scope

const OTP_TTL_MINUTES = Number(process.env.OTP_TTL_MINUTES) || 10;

// --- GENERATE ---------------------------------------------------------
// A 6-digit integer OTP: 100000 .. 999999.
// crypto.randomInt is cryptographically secure, unlike Math.random().
// The lower bound of 100000 guarantees a full 6 digits (no leading zeros),
// which matters because we store the code as an int, not a string.

module.exports = fp(async function (fastify, opts) {
  fastify.decorate("generateOtp", function () {
    return crypto.randomInt(100000, 1_000_000);
  });
});
