"use strict";

const fp = require("fastify-plugin");
const { DataSource } = require("typeorm");

module.exports = fp(async function (fastify, opts) {
  let dataSource = opts.dataSource;
  fastify.decorate("appDataSource", function () {
    return dataSource;
  });

  if (dataSource) return;

  fastify.addHook("onReady", async function () {
    dataSource = new DataSource({
      type: "postgres",
      connectTimeoutMS: 5_000,
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      synchronize: process.env.NODE_ENV !== "production",
      entities: [fastify.userSchema(), fastify.registrationSchema()]
    });
    await dataSource.initialize();
  });

  fastify.addHook("onClose", async function () {
    if (dataSource?.isInitialized) await dataSource.destroy();
  });
});
