const express = require('express');
const router = express.Router();

/**
 * @route GET /api/ping
 * @desc Returns a pong response with service identifier
 * @access Public
 */
router.get('/', (req, res) => {
  try {
    // Log the request
    console.log(`[${new Date().toISOString()}] Ping request received from ${req.ip}`);
    
    // Return the exact response as specified in PRD
    res.status(200).json({
      message: "pong",
      service: "hello-ping-v1"
    });
  } catch (error) {
    console.error('Error in ping endpoint:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Internal server error',
      error_code: 'server_error'
    });
  }
});

module.exports = router;
