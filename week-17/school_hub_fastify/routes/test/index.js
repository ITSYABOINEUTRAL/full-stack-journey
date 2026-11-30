"use strict";

module.exports = async function (fastify) {
  fastify.get("/user-schema", async function () {
    return fastify.userSchema();
  });

  fastify.get("/db-config", async function () {
    return { connected: fastify.appDataSource().isInitialized };
  });
};
