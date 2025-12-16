// Middleware for API authentication and rate limiting
const rateLimit = require('express-rate-limit');
const config = require('../config/config');

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

// API key authentication middleware
const authenticateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'] || req.query.api_key;

  // For development purposes, if API key is not configured in environment,
  // we allow requests but warn in the console
  if (!config.gemini.apiKey || config.gemini.apiKey === 'YOUR_API_KEY_HERE' || config.gemini.apiKey === '') {
    console.warn('Warning: GEMINI_API_KEY not configured in environment. API functionality will not work.');
    // In development, we allow the request to continue but the service will fail appropriately
    next();
    return;
  }

  // If API key is provided in request, validate it
  if (apiKey) {
    if (apiKey !== config.gemini.apiKey) {
      return res.status(401).json({
        error: 'Invalid API key'
      });
    }
  }
  // If no API key provided in request but server has it configured,
  // in a secure setup we would require it, but for this proxy setup
  // the backend should use its own API key internally
  else {
    // Continue without API key since backend will use its own key internally
  }

  next();
};

// Simple user identification middleware
const identifyUser = (req, res, next) => {
  // In a real application, you might use JWT tokens or session IDs
  // For this demo, we'll use IP address or a provided user ID
  req.userId = req.headers['x-user-id'] || req.ip || 'anonymous';
  next();
};

// Error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = {
  limiter,
  authenticateApiKey,
  identifyUser,
  errorHandler
};