"use strict";

const fp = require("fastify-plugin");

// the use of fastify-plugin is required to be able
// to export the decorators to the outer scope

module.exports = fp(async function (fastify, opts) {
  fastify.decorate("getUser", function () {
    return {
      username: "Nwagu David-Isaac Okenwa",
      email: "nwagudavidisaac@gmail.com",
      activefromUser: true
    };
  });
});
