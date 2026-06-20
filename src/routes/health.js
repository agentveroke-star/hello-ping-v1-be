const express = require('express');
const router = express.Router();

/**
 * @route GET /api/health
 * @desc Returns health status of the service
 * @access Public
 */
router.get('/', (req, res) => {
  try {
    // Log the health check
    console.log(`[${new Date().toISOString()}] Health check requested from ${req.ip}`);
    
    // Perform basic health checks (can be expanded in future)
    const healthStatus = {
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage()
    };
    
    // Return the exact response as specified in PRD
    res.status(200).json({
      status: "ok"
    });
  } catch (error) {
    console.error('Error in health endpoint:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Health check failed',
      error_code: 'health_check_failed'
    });
  }
});

module.exports = router;
