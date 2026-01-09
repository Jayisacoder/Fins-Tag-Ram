# Data Flow Documentation

## Overview
This document describes the data flow through the Generative Instagram with AI application.

## 1. Image Generation Flow

### Sequence
User Input → Frontend → API Route → OpenAI → Frontend → User

### Steps
1. **User Input**: User enters a prompt in the Generate page
2. **Frontend Validation**: Client validates prompt is not empty
3. **API Request**: POST request to `/api/generate` with prompt
4. **Server Validation**: API validates prompt and OpenAI API key
5. **External API Call**: OpenAI DALL·E 2 API called with prompt
6. **Response Processing**: Extract image URL from OpenAI response
7. **Client Display**: Show generated image to user
8. **Publish Option**: User can publish image to feed

## 2. Publishing Flow

### Sequence
Generated Image → API Route → Database → Confirmation

### Steps
1. **User Action**: User clicks "Publish" on generated image
2. **API Request**: POST request to `/api/publish` with imageUrl and prompt
3. **Server Validation**: Validate required fields
4. **Database Operation**: Create record in `published_images` table
5. **Response**: Return created record with ID and timestamps
6. **Confirmation**: Show success message to user

## 3. Feed Retrieval Flow

### Sequence
Page Load → API Request → Database Query → Frontend Render

### Steps
1. **Page Load**: Feed page loads or user navigates to it
2. **API Request**: GET request to `/api/feed` with pagination params
3. **Query Processing**: Parse page and limit parameters
4. **Database Query**: 
   - Count total records
   - Fetch paginated records ordered by creation date
5. **Response**: Return images array with pagination metadata
6. **Frontend Render**: Display images in grid layout

## 4. Hearts Update Flow

### Sequence
User Click → Optimistic Update → API Request → Database → Sync

### Steps
1. **User Action**: User clicks heart icon on an image
2. **Optimistic Update**: Immediately update UI (hearts + 1)
3. **API Request**: PUT request to `/api/feed` with ID and new hearts count
4. **Server Validation**: Validate ID exists and hearts is valid
5. **Database Operation**: Atomic update of hearts count
6. **Response**: Return updated record
7. **Error Handling**: Roll back optimistic update if API fails

## Database Schema Flow

### Table: published_images
```sql
CREATE TABLE published_images (
  id SERIAL PRIMARY KEY,
  image_url TEXT NOT NULL,
  prompt TEXT NOT NULL,
  hearts INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Data Relationships
- Each published image is a unique record
- Hearts are updated atomically to prevent race conditions
- Created_at enables chronological ordering
- No foreign key relationships in MVP

## Error Flow

### Error Handling Pattern
1. **Client-Side**: Immediate validation feedback
2. **API-Side**: Request validation with descriptive errors
3. **Database-Side**: Transaction rollback on errors
4. **External API-Side**: Graceful degradation with error messages

### Error Recovery
- Failed image generation: Retry option
- Failed publish: Save data locally, retry later
- Network errors: Auto-retry with exponential backoff
- Database errors: Log and return user-friendly message
