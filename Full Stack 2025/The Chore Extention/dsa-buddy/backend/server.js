const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const llmService = require('./services/llmService');
const videoService = require('./services/videoService');
const cacheService = require('./services/cacheService');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(express.json({ limit: '10mb' }));

// CORS Configuration for Chrome Extension
const corsOptions = {
  origin: function (origin, callback) {
    // Allow Chrome extension origins and localhost
    if (!origin || 
        origin.startsWith('chrome-extension://') || 
        origin.includes('localhost') ||
        process.env.ALLOWED_ORIGINS?.split(',').includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'User-Agent']
};

app.use(cors(corsOptions));

// Rate Limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: {
    error: 'Too many requests from this IP, please try again later.',
    retryAfter: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/solve', limiter);

// Request validation middleware
const validateSolveRequest = [
  body('problem')
    .isString()
    .isLength({ min: 10, max: 10000 })
    .withMessage('Problem text must be between 10 and 10000 characters'),
  body('title')
    .optional()
    .isString()
    .isLength({ max: 200 })
    .withMessage('Title must be less than 200 characters'),
  body('platform')
    .optional()
    .isIn(['leetcode', 'geeksforgeeks', 'codeforces'])
    .withMessage('Platform must be leetcode, geeksforgeeks, or codeforces'),
  body('action')
    .optional()
    .isIn(['analyze', 'hints', 'videos'])
    .withMessage('Action must be analyze, hints, or videos')
];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Main solve endpoint
app.post('/solve', validateSolveRequest, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { problem, title, platform, action = 'analyze' } = req.body;
    
    console.log('Received solve request:', {
      action,
      platform,
      title: title?.substring(0, 50) + '...',
      problemLength: problem.length
    });

    // Generate cache key
    const cacheKey = cacheService.generateKey(problem, title, platform, action);
    
    // Check cache first
    const cachedResponse = cacheService.get(cacheKey);
    if (cachedResponse) {
      console.log('Returning cached response');
      return res.json(cachedResponse);
    }

    let responseData = {};

    // Handle different actions
    switch (action) {
      case 'analyze':
        // Get summary, hints, and videos in one call
        const [summaryData, videoData] = await Promise.all([
          llmService.analyzeProblem(problem, title, platform),
          videoService.searchVideos(title || extractTitleFromProblem(problem), platform)
        ]);
        
        responseData = {
          summary: summaryData.summary,
          hints: summaryData.hints,
          videos: videoData,
          timestamp: new Date().toISOString()
        };
        break;

      case 'hints':
        const hintsData = await llmService.generateHints(problem, title, platform);
        responseData = {
          hints: hintsData.hints,
          timestamp: new Date().toISOString()
        };
        break;

      case 'videos':
        const videos = await videoService.searchVideos(title || extractTitleFromProblem(problem), platform);
        responseData = {
          videos: videos,
          timestamp: new Date().toISOString()
        };
        break;

      default:
        return res.status(400).json({
          error: 'Invalid action specified'
        });
    }

    // Cache the response
    cacheService.set(cacheKey, responseData);

    res.json(responseData);

  } catch (error) {
    console.error('Error in /solve endpoint:', error);
    
    // Handle specific error types
    if (error.message.includes('API key') || error.message.includes('authentication')) {
      return res.status(401).json({
        error: 'Authentication failed',
        message: 'Please check your API configuration'
      });
    }
    
    if (error.message.includes('rate limit') || error.message.includes('quota')) {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Too many requests to LLM service'
      });
    }

    res.status(500).json({
      error: 'Internal server error',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  
  if (error.message === 'Not allowed by CORS') {
    return res.status(403).json({
      error: 'CORS policy violation',
      message: 'Origin not allowed'
    });
  }
  
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    message: `${req.method} ${req.originalUrl} not found`
  });
});

// Utility function to extract title from problem text
function extractTitleFromProblem(problemText) {
  // Try to extract a meaningful title from the first line or sentence
  const firstLine = problemText.split('\n')[0];
  const firstSentence = problemText.split('.')[0];
  
  const candidate = firstLine.length < firstSentence.length ? firstLine : firstSentence;
  
  // Clean up and truncate
  return candidate
    .replace(/[^\w\s-]/g, '')
    .trim()
    .substring(0, 50);
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 DSA Buddy Backend API running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/health`);
  console.log(`🧠 LLM Service: ${llmService.getProviderInfo()}`);
});

module.exports = app;