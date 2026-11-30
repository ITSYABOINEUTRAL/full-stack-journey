"use strict";

module.exports = async function (fastify, opts) {
  fastify.get("/", async function (request, reply) {
    return { hellofromUtilsRoute: true };
  });

  fastify.get("/create-otp-metadata", async function (req, res) {
    return fastify.createOtpMetadata();
  });

  fastify.get("/generate-otp", async function (request, reply) {
    return fastify.generateOtp();
  });

  fastify.post("/is-expired", async function (request, reply) {
    if (!request.body?.time_sent) return reply.code(400).send({ message: "time_sent is required" });
    return { isExpired: fastify.isExpired(request.body) };
  });

  fastify.get("/refresh-otp-metadata", async function (request, reply) {
    return fastify.refreshOtpMetadata();
  });

  fastify.post("/verify-otp", async function (request, reply) {
    return fastify.verifyOtp(request.body?.meta, request.body?.code);
  });
};
