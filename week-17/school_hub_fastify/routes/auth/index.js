"use strict";

module.exports = async function (fastify) {
  fastify.get("/", async function () {
    return { weAreMigratingToFastify: true };
  });

  fastify.get("/logout", async function () {
    return fastify.logoutUser();
  });
};
