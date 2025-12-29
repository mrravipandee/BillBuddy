# DSA Buddy Backend API

A Node.js + Express backend service for the DSA Buddy Chrome Extension that provides AI-powered problem analysis, hints, and video recommendations.

## 🚀 Quick Start

### Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

### Environment Configuration

Create a `.env` file with your API keys:

```env
# Required
PORT=3001
OPENAI_API_KEY=your_openai_api_key_here

# Optional
YOUTUBE_API_KEY=your_youtube_api_key_here
NODE_ENV=development
```

## 📡 API Endpoints

### POST /solve

Main endpoint for problem analysis and hints generation.

**Request Body:**
```json
{
  "problem": "Given an array of integers, return indices of two numbers that add up to target...",
  "title": "Two Sum",
  "platform": "leetcode",
  "action": "analyze"
}
```

**Response:**
```json
{
  "summary": "This problem involves finding two numbers that sum to a target using hash maps for O(n) efficiency.",
  "hints": [
    "Consider using a hash map to store complements for O(1) lookup time",
    "Think about what you need to find for each element to reach the target"
  ],
  "videos": [
    {
      "title": "Two Sum - Complete Solution Walkthrough",
      "url": "https://youtube.com/watch?v=...",
      "author": "NeetCode",
      "duration": "12:34"
    }
  ],
  "timestamp": "2025-09-25T10:30:00.000Z"
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-09-25T10:30:00.000Z",
  "version": "1.0.0",
  "environment": "development"
}
```

## 🧠 LLM Integration

### OpenAI (Recommended)
- Set `OPENAI_API_KEY` in your `.env` file
- Uses GPT-3.5-turbo for cost-effective analysis
- Contextual prompts for DSA problem analysis

### Mock Service
- Fallback when no API key is provided
- Intelligent pattern recognition for hints
- Great for development and testing

## 📺 Video Service

### YouTube Data API v3
- Set `YOUTUBE_API_KEY` for real video search
- Searches for relevant coding tutorials
- Returns video metadata and durations

### Mock Videos
- Provides realistic mock video data
- Generated based on problem context
- Includes popular coding channels

## 🚀 Features

- **Smart Caching**: Reduces API calls and improves response times
- **Rate Limiting**: Protects against abuse (100 requests per 15 minutes)
- **CORS Support**: Configured for Chrome extensions
- **Error Handling**: Comprehensive error responses
- **Request Validation**: Input sanitization and validation
- **Mock Services**: Works without external API keys

## 📊 Performance

- **Caching**: 1-hour TTL for API responses
- **Rate Limiting**: 100 requests per IP per 15 minutes
- **Timeouts**: 30-second timeout for external API calls
- **Retry Logic**: Built-in retry for transient failures

## 🔧 Development

```bash
# Start with auto-reload
npm run dev

# Run tests
npm test

# Check health
curl http://localhost:3001/health

# Test solve endpoint
curl -X POST http://localhost:3001/solve \
  -H "Content-Type: application/json" \
  -d '{
    "problem": "Given an array, find two numbers that sum to target",
    "title": "Two Sum",
    "platform": "leetcode",
    "action": "analyze"
  }'
```

## 🌐 Deployment

### Environment Variables
- `NODE_ENV=production`
- `PORT=3001`
- `OPENAI_API_KEY=your_production_key`
- `YOUTUBE_API_KEY=your_production_key`

### Docker (Optional)
```bash
# Build image
docker build -t dsa-buddy-backend .

# Run container
docker run -p 3001:3001 --env-file .env dsa-buddy-backend
```

## 📝 License

MIT License - see LICENSE file for details.