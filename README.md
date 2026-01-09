# Generative Instagram with AI

## Technical Skills Assessment
- **TS.3.3**: Configure servers (Object Relational Mapping with Prisma)
- **TS.3.4**: Design systems & architecture (RESTful API design and data flow)

## Project Overview
Instagram is so 2023! Instead of taking photos yourself, you'll generate them with AI and share them with friends and the world. This project is a full-stack application that uses Next.js/React, OpenAI's DALL·E 2, and Prisma ORM with PostgreSQL to store and manage AI-generated published images.

## Tech Stack
- **Frontend**: Next.js 16.1.1 (App Router), React 19.2.3
- **Backend**: Next.js API Routes (Node.js)
- **ORM**: Prisma 7.2.0 with Neon adapter (TS.3.3)
- **Database**: PostgreSQL via Neon.com (serverless)
- **AI Service**: Pollinations AI (Free, no API key required)
- **Testing**: Vitest 4.0.16
- **Package Manager**: npm

## Prerequisites
- Node.js 18+
- npm
- Neon.com account (free tier)

## Setup Instructions

### 1. Clone and Install
```bash
git clone <your-repository>
cd generative-instagram-ai
npm install
```

### 2. Environment Configuration
```bash
# Copy environment file
cp .env.example .env

# Edit .env with your credentials:
# DATABASE_URL from Neon.com
```

### 3. Database Setup
```bash
# Generate Prisma Client
npx prisma generate

# Create and apply migration
npx prisma migrate dev --name init
```

### 4. Run Development Server
```bash
npm run dev
# Open http://localhost:3000
```

### 5. Run Tests
```bash
npm test              # Run all tests
npm run test:watch    # Run in watch mode
```

## Project Structure
```text
/
├── app/
│   ├── page.jsx                # Generate page
│   ├── feed/
│   │   └── page.jsx            # Feed page
│   ├── api/
│   │   ├── generate/
│   │   │   └── route.js        # POST /api/generate
│   │   ├── publish/
│   │   │   └── route.js        # POST /api/publish
│   │   └── feed/
│   │       └── route.js        # GET & PUT /api/feed
│   ├── globals.css
│   └── layout.jsx
├── prisma/
│   ├── schema.prisma           # PublishedImage model
│   └── migrations/             # Migration files
├── tests/
│   ├── database-schema.test.js
│   ├── api-generate.test.js
│   ├── api-publish.test.js
│   ├── api-feed-get.test.js
│   └── api-feed-put.test.js
├── setup/
│   └── testSetup.js
├── docs/
│   ├── API.md
│   ├── DATA-FLOW.md
│   └── architecture-diagram.png
├── .env (gitignored)
├── .env.example
├── prisma.config.js
├── vitest.config.js
├── jsconfig.json
└── README.md
```

## API Endpoints
- **POST /api/generate** - Generate AI image from prompt
- **POST /api/publish** - Save generated image to database
- **GET /api/feed** - Get paginated feed of published images
- **PUT /api/feed** - Update hearts/likes for an image

## Architecture
The application follows a three-tier architecture:
1. **Presentation Layer**: Next.js React components
2. **Application Layer**: Next.js API Routes
3. **Data Layer**: Prisma ORM with PostgreSQL

## Testing
The project includes comprehensive tests for:
- Database schema and operations
- API endpoint validation and error handling
- CRUD operations with Prisma
- Pagination and query operations

## Troubleshooting
- **Prisma Client not found**: Run `npx prisma generate`
- **Database connection errors**: Verify `DATABASE_URL` in `.env` includes `?sslmode=require`
- **OpenAI API errors**: Check `OPENAI_API_KEY` and DALL·E 2 access
- **Tests timing out**: Increase timeout in `vitest.config.js`

## Resources
- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Neon PostgreSQL](https://neon.tech/docs/introduction)
- [OpenAI DALL·E 2 API](https://platform.openai.com/docs/guides/images)
- [Vitest Testing Framework](https://vitest.dev/)
