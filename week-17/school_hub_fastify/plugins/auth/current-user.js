"use strict";

const fp = require("fastify-plugin");

module.exports = fp(async function (fastify) {
  fastify.decorate("currentUser", async function (request, reply) {
    const match = /^Bearer (\S+)$/i.exec(request.headers.authorization || "");
    if (!match) return reply.code(401).send({ message: "Authentication required" });

    let claims;
    try {
      claims = fastify.verifyToken(match[1]);
    } catch {
      return reply.code(401).send({ message: "Invalid or expired token" });
    }

    if (!Number.isInteger(claims?.id)) {
      return reply.code(401).send({ message: "Invalid token" });
    }

    const user = await fastify.appDataSource().getRepository("User").findOneBy({ id: claims.id });
    if (!user) return reply.code(401).send({ message: "User not found" });
    if (!user.isActive) return reply.code(403).send({ message: "This account has been deactivated" });
    return fastify.toPublicUser(user);
  });
});
