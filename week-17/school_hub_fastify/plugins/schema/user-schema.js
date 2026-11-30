"use strict";

const fp = require("fastify-plugin");
const { EntitySchema } = require("typeorm");

// A PENDING signup. This is NOT a user yet.
// It holds the entered details plus the OTP state in reg_metadata.
// When the OTP is verified, the controller creates a real User from this
// row and then deletes it. Nothing here ever lands in the users table
// until verification succeeds.

// the use of fastify-plugin is required to be able
// to export the decorators to the outer scope

module.exports = fp(async function (fastify, opts) {
  fastify.decorate("userSchema", function () {
    const userSchema = new EntitySchema({
      name: "User",
      tableName: "users",

      columns: {
        id: {
          type: "int",
          primary: true,
          generated: true
        },

        fullName: {
          type: "varchar",
          length: 150
        },

        email: {
          type: "varchar",
          length: 150,
          unique: true
        },

        password: {
          type: "varchar",
          length: 100,
          select: false
        },

        role: {
          type: "enum",
          enum: ["admin", "teacher", "student"],
          default: "student"
        },

        avatar: {
          type: "varchar",
          length: 500,
          nullable: true
        },

        isActive: {
          type: "boolean",
          default: true
        },

        // Registration / email-verification state, stored as JSON:
        //   {
        //     otp:          123456,                       // 6-digit code
        //     is_verified:  false,                        // flipped true on verify
        //     time_sent:    "2026-11-18T10:00:00.000Z",   // when the code was issued
        //     time_updated: "2026-11-18T10:00:00.000Z"    // last change to this blob
        //   }
        // jsonb lets Postgres store and index it as real JSON.
        reg_metadata: {
          type: "jsonb",
          nullable: true
        },

        createdAt: {
          type: "timestamp",
          createDate: true
        },

        updatedAt: {
          type: "timestamp",
          updateDate: true
        }
      }
    });
    return userSchema;
  });
});
