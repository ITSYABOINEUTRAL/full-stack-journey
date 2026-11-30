"use strict";

const fp = require("fastify-plugin");
const jwt = require("jsonwebtoken");

module.exports = fp(async function (fastify) {
  fastify.decorate("verifyToken", function (token) {
    return jwt.verify(token, process.env.JWT_SECRET);
  });
});
