"use strict";

const fp = require("fastify-plugin");

module.exports = fp(async function (fastify) {
  const origin = "https://school-hub.okenwa-nwagu.workers.dev";
  const methods = "GET,POST,PUT,PATCH,DELETE";
  const headers = "Content-Type,Authorization,X-API-Key";

  fastify.addHook("onRequest", async function (request, reply) {
    reply.header("Vary", "Origin");
    reply.header("Access-Control-Allow-Origin", origin);
  });

  fastify.options("/*", async function (request, reply) {
    return reply.header("Access-Control-Allow-Methods", methods).header("Access-Control-Allow-Headers", headers).code(204).send();
  });
});
