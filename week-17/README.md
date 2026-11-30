# Week 17 — Express to Fastify Migration

## Overview

This week, we worked on migrating the School Hub backend from Express to Fastify as an assignment. This involved moving away from our previous Express-based backend structure and reorganizing the application around Fastify's plugin-based architecture.

During the migration, we adapted our authentication logic, registration process, OTP verification, email service, database configuration, and API routes to work with Fastify. We also worked with Fastify plugins, decorators, autoloading, and route organization.

The frontend API configuration was updated to communicate with the migrated backend, including the new API version.

## What We Worked On

- Migrated the backend from Express to Fastify.
- Set up a Fastify application using Fastify CLI.
- Learned and implemented Fastify's plugin-based architecture.
- Used `@fastify/autoload` to automatically load plugins and routes.
- Organized authentication functionality into separate plugins.
- Used Fastify decorators to share functionality across the application.
- Migrated signup, login, email checking, OTP verification, and resend OTP logic.
- Migrated the Nodemailer email service.
- Updated PostgreSQL and TypeORM database configuration.
- Organized API routes under the new versioned API structure.
- Updated the frontend API URL from API v1 to API v3.
- Continued using bcrypt for password hashing and JWT for authentication.

## Fastify Architecture

The backend is now organized into two main folders:

### Plugins

Plugins provide reusable functionality throughout the application, including:

- Database configuration.
- Email service.
- Authentication logic.
- OTP utilities.
- JWT utilities.
- User schemas.
- Registration schemas.
- CORS configuration.

### Routes

Routes define the endpoints available to the application and connect incoming requests to the appropriate functionality.

The routes are automatically loaded by Fastify through `@fastify/autoload`.

## Authentication Features

The migrated backend supports:

- Email checking.
- User registration.
- OTP generation and email delivery.
- OTP verification.
- Resending OTP codes.
- User login.
- JWT generation and verification.
- Retrieving the current user.
- Logout endpoint.

## Technologies and Concepts

- Node.js
- Fastify 5
- Fastify CLI
- Fastify Plugins
- Fastify Decorators
- `@fastify/autoload`
- React
- Vite
- PostgreSQL
- TypeORM
- Nodemailer
- SMTP
- bcrypt
- JWT
- OTP verification
- JSONB

## Important Files

### Backend

- `app.js` — Main Fastify application configuration.
- `plugins/` — Reusable application functionality.
- `plugins/auth/` — Authentication-related plugins.
- `plugins/schema/` — User and registration database schemas.
- `plugins/utils/` — OTP and JWT utility functions.
- `plugins/db-config/` — PostgreSQL and TypeORM configuration.
- `plugins/email-service/` — Nodemailer email service.
- `routes/` — API endpoint definitions.
- `routes/api/v3/auth/index.js` — Version 3 authentication routes.

### Frontend

- `src/api.js` — API requests to the Fastify backend.
- `src/components/SignupForm.jsx` — Registration form.
- `src/components/OtpForm.jsx` — OTP verification form.
- `src/components/LoginForm.jsx` — Login form.
- `src/components/LoginScreen.jsx` — Authentication screen management.
- `src/App.jsx` — Authentication state and dashboard rendering.

## Current Status

The School Hub backend has been migrated from Express to Fastify, with the existing authentication and OTP registration functionality reorganized to work with the new framework.

The project is still under development. Some dashboard data and student management functionality remain frontend demonstrations or unfinished backend functionality.