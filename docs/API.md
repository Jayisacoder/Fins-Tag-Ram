# API Documentation

## Overview
This document describes the RESTful API endpoints for the Generative Instagram with AI application.

## Base URL
All endpoints are relative to: `http://localhost:3000/api`

---

## Endpoint 1: Generate Image

### `POST /api/generate`

Generate an AI image using OpenAI's DALL·E 2.

#### Request Body
```json
{
  "prompt": "A beautiful sunset over mountains"
}
```

#### Success Response (200)
```json
{
  "imageUrl": "https://oaidalleapiprodscus.blob.core.windows.net/...",
  "prompt": "A beautiful sunset over mountains"
}
```

#### Error Responses
- **400 Bad Request**: Missing or invalid prompt
- **500 Internal Server Error**: OpenAI API error

---

## Endpoint 2: Publish Image

### `POST /api/publish`

Save a generated image to the database.

#### Request Body
```json
{
  "imageUrl": "https://oaidalleapiprodscus.blob.core.windows.net/...",
  "prompt": "A beautiful sunset over mountains"
}
```

#### Success Response (201)
```json
{
  "id": 1,
  "imageUrl": "https://oaidalleapiprodscus.blob.core.windows.net/...",
  "prompt": "A beautiful sunset over mountains",
  "hearts": 0,
  "createdAt": "2024-01-09T12:00:00.000Z"
}
```

#### Error Responses
- **400 Bad Request**: Missing required fields
- **500 Internal Server Error**: Database error

---

## Endpoint 3: Get Feed

### `GET /api/feed`

Retrieve paginated feed of published images.

#### Query Parameters
- `page` (optional): Page number, default: 1
- `limit` (optional): Items per page, default: 10, max: 50

#### Example Request
`GET /api/feed?page=2&limit=5`

#### Success Response (200)
```json
{
  "images": [
    {
      "id": 1,
      "imageUrl": "...",
      "prompt": "...",
      "hearts": 42,
      "createdAt": "..."
    }
  ],
  "total": 100,
  "page": 2,
  "limit": 5,
  "totalPages": 20
}
```

#### Error Responses
- **400 Bad Request**: Invalid page or limit values
- **500 Internal Server Error**: Database error

---

## Endpoint 4: Update Hearts

### `PUT /api/feed`

Update the hearts/likes count for an image.

#### Request Body
```json
{
  "id": 1,
  "hearts": 43
}
```

#### Success Response (200)
```json
{
  "id": 1,
  "imageUrl": "...",
  "prompt": "...",
  "hearts": 43,
  "createdAt": "..."
}
```

#### Error Responses
- **400 Bad Request**: Missing or invalid fields
- **404 Not Found**: Image ID doesn't exist
- **500 Internal Server Error**: Database error
