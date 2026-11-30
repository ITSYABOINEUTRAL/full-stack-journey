"use strict";

const fp = require("fastify-plugin");

module.exports = fp(async function (fastify) {
  fastify.decorate("toPublicUser", function (user) {
    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      createdAt: user.createdAt
    };
  });
});
