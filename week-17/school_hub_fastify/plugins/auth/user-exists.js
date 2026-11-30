"use strict";

const fp = require("fastify-plugin");

module.exports = fp(async function (fastify) {
  fastify.decorate("userExists", async function (email, users = fastify.appDataSource().getRepository("User")) {
    return Boolean(await users.findOneBy({ email }));
  });
});
