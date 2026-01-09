---
applyTo: '**'
---
okay go file by file and fill in the missing stuff FOR EVERY FILE IN THIS ENTIRE PROJECT THERE IS A COMMENT REPLACE THE COMMENT WHERE IT IS WITH THE CORRECT CODE USE this for guidelines:

Core Application Features
AI Image Generation

Generate images from user-written text prompts

Uses OpenAI DALL·E 2 for image generation

Supports single-image generation per prompt

Fixed image resolution (512×512)

Displays generated image immediately after creation

Displays the prompt used to generate the image

Handles AI service errors with user-friendly messaging

Image Publishing & Persistence

Publish generated images to a public feed

Persist published images in a PostgreSQL database

Store image URL, prompt, hearts count, and timestamp

Automatically assigns creation timestamps

Default hearts (likes) count initialized to zero

Published images remain available across sessions

Social Feed Functionality

Public feed displaying all published images

Images ordered by newest first

Displays image, prompt, hearts count, and creation date

Supports pagination for scalable feeds

Configurable page size with enforced maximum limits

Gracefully handles empty feeds and end-of-feed scenarios

Likes / Hearts System

Users can heart (like) published images

Hearts count stored and updated in the database

Atomic updates prevent race conditions

Supports setting hearts to zero or higher

Optimistic UI updates for responsive interaction

Frontend User Experience
Generate Page

Text input for AI prompt

Generate button to trigger image creation

Loading indicator during AI generation

Disabled controls during async operations

Error handling and user feedback

Publish button appears after successful generation

Confirmation message after successful publishing

Feed Page

Grid or list layout for images

Heart button for each image

Pagination controls (load more or page-based)

Loading indicators during data fetch

Graceful handling of errors and empty states

API & Backend Features
Image Generation API

POST endpoint for AI image generation

Strong request validation for prompt input

Standardized success and error responses

Proper HTTP status code usage

Centralized error logging

Image Publishing API

POST endpoint to publish images

Validates image URL and prompt

Persists records using Prisma ORM

Returns full published object on success

Robust database error handling

Feed Retrieval API

GET endpoint for paginated image feed

Supports page and limit query parameters

Enforces maximum page size

Returns total count and total pages

Handles invalid pagination inputs safely

Hearts Update API

PUT endpoint to update hearts count

Validates ID and hearts input

Handles missing and non-existent records

Performs atomic database updates

Returns updated image data

Database & ORM Features

Prisma ORM with Neon PostgreSQL adapter

Serverless PostgreSQL support

Snake_case database mapping with camelCase models

Auto-incrementing primary keys

Full CRUD support for published images

Advanced querying (pagination, ordering, filtering)

Connection pooling via Neon adapter

Testing & Quality Assurance

Comprehensive automated test suite (55+ tests)

Database schema validation tests

API endpoint tests for success and failure cases

Pagination, ordering, and edge case coverage

Test database isolation and cleanup

Zero skipped or pending tests requirement

Documentation & Architecture

Detailed README with setup and usage instructions

API documentation with request/response examples

Data flow documentation for all major flows

Architecture diagram illustrating system layers

Troubleshooting guidance for common issues

Environment & Configuration

Secure environment variable management

Example environment configuration provided

Git-safe handling of secrets

Local and test environment compatibility

Developer Experience

Modern Next.js App Router architecture

Clear project structure

Prisma Studio support for database inspection

Vitest testing framework integration

pnpm-based dependency management