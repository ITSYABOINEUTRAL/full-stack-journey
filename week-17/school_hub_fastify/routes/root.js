"use strict";

module.exports = async function (fastify, opts) {
  fastify.get("/", async function (request, reply) {
    return { message: "School Hub Management API is running" };
  });

  fastify.get("/user", async function (request, reply) {
    return fastify.getUser();
  });
};
