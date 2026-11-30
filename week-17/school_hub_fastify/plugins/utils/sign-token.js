"use strict";

const fp = require("fastify-plugin");
const jwt = require("jsonwebtoken");

module.exports = fp(async function (fastify) {
  fastify.decorate("signToken", function (user) {
    return jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d"
      }
    );
  });
});
