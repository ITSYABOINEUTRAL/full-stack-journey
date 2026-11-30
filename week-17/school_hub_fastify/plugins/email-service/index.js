"use strict";

const fp = require("fastify-plugin");

const nodemailer = require("nodemailer");
const { EMAIL_USER, EMAIL_PASS } = process.env;

// How long a code stays valid (used in the email copy).
const OTP_TTL_MINUTES = Number(process.env.OTP_TTL_MINUTES) || 10;

// create email
let configOptions = {
  // host: 'smtp.gmail.com',
  service: "gmail",
  port: 587,
  secure: false,
  tls: {
    rejectUnauthorized: true,
    minVersion: "TLSv1.2"
  },
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS
  }
};

// create a reusable transporter
const transporter = nodemailer.createTransport(configOptions);

module.exports = fp(async function (fastify, opts) {
  fastify.decorate("sendOtpEmail", async function (to, code) {
    if (!EMAIL_USER || !EMAIL_PASS) {
      if (process.env.NODE_ENV === "production") throw new Error("Email credentials are required");
      console.log(`\n[mail-service] EMAIL_USER/EMAIL_PASS not set — OTP for ${to} ` + `is ${code} (valid ${OTP_TTL_MINUTES} minutes)\n`);
      return { delivered: false };
    }

    await transporter.sendMail({
      from: "School Hub",
      to,
      subject: "School Hub Email Verification",
      text: `Hello from School Hub! Your verification code is ${code}. It expires in ${OTP_TTL_MINUTES} minutes.`,
      html: `
          <p>Hello from School Hub!</p>
          <p>Your verification code is:</p>
          <p style="font-size:24px;font-weight:bold;letter-spacing:4px">${code}</p>
          <p>It expires in ${OTP_TTL_MINUTES} minutes. If you didn't request this, ignore this email.</p>
        `,
      signal: AbortSignal.timeout(30_000)
    });

    return { delivered: true };
  });
  
  fastify.decorate("transporter", function () {
    return transporter;
  })
});

// Send a verification code.
// Returns { delivered: boolean }. If EMAIL_USER / EMAIL_PASS aren't set
// we DON'T try to send — we log the code to the console instead, so the
// OTP flow is testable in class without a Gmail App Password.

// export transporter + the helper

