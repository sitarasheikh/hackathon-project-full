// Performance metrics and monitoring utility
const logger = require('./logger');

class Metrics {
  constructor() {
    this.metrics = {
      requests: 0,
      errors: 0,
      responseTimes: [],
      activeConnections: 0
    };

    // Set up periodic metrics logging
    setInterval(() => {
      this.logMetrics();
    }, 300000); // Log every 5 minutes
  }

  // Record a request
  recordRequest(responseTime, path, method) {
    this.metrics.requests++;
    this.metrics.responseTimes.push(responseTime);

    // Keep response times array at reasonable size
    if (this.metrics.responseTimes.length > 1000) {
      this.metrics.responseTimes.shift();
    }

    logger.info('Request processed', {
      path,
      method,
      responseTime: `${responseTime}ms`,
      totalRequests: this.metrics.requests
    });
  }

  // Record an error
  recordError(error, path, method) {
    this.metrics.errors++;

    logger.error('Request error', {
      path,
      method,
      error: error.message,
      totalErrors: this.metrics.errors
    });
  }

  // Calculate average response time
  getAverageResponseTime() {
    if (this.metrics.responseTimes.length === 0) {
      return 0;
    }

    const sum = this.metrics.responseTimes.reduce((a, b) => a + b, 0);
    return Math.round(sum / this.metrics.responseTimes.length);
  }

  // Get current metrics summary
  getMetrics() {
    return {
      totalRequests: this.metrics.requests,
      totalErrors: this.metrics.errors,
      averageResponseTime: this.getAverageResponseTime(),
      errorRate: this.metrics.requests > 0
        ? ((this.metrics.errors / this.metrics.requests) * 100).toFixed(2)
        : 0,
      activeConnections: this.metrics.activeConnections
    };
  }

  // Log current metrics
  logMetrics() {
    const metrics = this.getMetrics();

    logger.info('System metrics', metrics);
  }

  // Middleware for performance monitoring
  middleware() {
    const self = this; // Capture the instance context
    return (req, res, next) => {
      const start = Date.now();

      // Capture the original end method
      const originalEnd = res.end;

      res.end = function(chunk, encoding) {
        const responseTime = Date.now() - start;

        // Record the request metrics using the captured instance
        self.recordRequest(responseTime, req.path, req.method);

        // Call the original end method
        originalEnd.call(this, chunk, encoding);
      };

      next();
    };
  }
}

// Create a singleton instance
const metricsUtil = new Metrics();

module.exports = metricsUtil;