"use strict";

module.exports = async function (fastify) {
  fastify.post("/signup", (request, reply) => fastify.registerUser(request, reply));
  fastify.post("/verify-otp", (request, reply) => fastify.verifyRegistration(request, reply));
  fastify.post("/resend-otp", (request, reply) => fastify.resendOtp(request, reply));
  fastify.post("/login", (request, reply) => fastify.loginUser(request, reply));
  fastify.post("/check-email", (request, reply) => fastify.checkEmail(request, reply));
  fastify.get("/me", (request, reply) => fastify.currentUser(request, reply));
};
