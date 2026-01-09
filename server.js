const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Helper function to return status code responses
const getStatusCodeResponse = (code) => {
  const statusMessages = {
    // 1xx Informational
    100: { status: 'Continue', message: 'Continue with request' },
    101: { status: 'Switching Protocols', message: 'Switching to WebSocket protocol' },
    
    // 2xx Success
    200: { status: 'OK', message: 'Request successful' },
    201: { status: 'Created', message: 'Resource created successfully' },
    202: { status: 'Accepted', message: 'Request accepted for processing' },
    203: { status: 'Non-Authoritative Information', message: 'Request successful but from cached source' },
    204: { status: 'No Content', message: 'Request successful with no content to return' },
    205: { status: 'Reset Content', message: 'Reset the content' },
    206: { status: 'Partial Content', message: 'Partial content delivered' },
    
    // 3xx Redirection
    300: { status: 'Multiple Choices', message: 'Multiple options available' },
    301: { status: 'Moved Permanently', message: 'Resource permanently moved' },
    302: { status: 'Found', message: 'Resource temporarily moved' },
    303: { status: 'See Other', message: 'See other resource' },
    304: { status: 'Not Modified', message: 'Resource not modified since last request' },
    305: { status: 'Use Proxy', message: 'Must use proxy' },
    307: { status: 'Temporary Redirect', message: 'Temporary redirect' },
    308: { status: 'Permanent Redirect', message: 'Permanent redirect' },
    
    // 4xx Client Error
    400: { status: 'Bad Request', message: 'Invalid request syntax' },
    401: { status: 'Unauthorized', message: 'Authentication required' },
    402: { status: 'Payment Required', message: 'Payment required' },
    403: { status: 'Forbidden', message: 'Access forbidden' },
    404: { status: 'Not Found', message: 'Resource not found' },
    405: { status: 'Method Not Allowed', message: 'HTTP method not allowed' },
    406: { status: 'Not Acceptable', message: 'Content type not acceptable' },
    407: { status: 'Proxy Authentication Required', message: 'Proxy authentication required' },
    408: { status: 'Request Timeout', message: 'Request timeout' },
    409: { status: 'Conflict', message: 'Request conflict with current state' },
    410: { status: 'Gone', message: 'Resource permanently deleted' },
    411: { status: 'Length Required', message: 'Content-Length header required' },
    412: { status: 'Precondition Failed', message: 'Precondition failed' },
    413: { status: 'Payload Too Large', message: 'Request payload too large' },
    414: { status: 'URI Too Long', message: 'Request URI too long' },
    415: { status: 'Unsupported Media Type', message: 'Unsupported media type' },
    416: { status: 'Range Not Satisfiable', message: 'Range not satisfiable' },
    417: { status: 'Expectation Failed', message: 'Expectation failed' },
    418: { status: "I'm a Teapot", message: "I'm a teapot" },
    422: { status: 'Unprocessable Entity', message: 'Unprocessable entity' },
    429: { status: 'Too Many Requests', message: 'Too many requests' },
    
    // 5xx Server Error
    500: { status: 'Internal Server Error', message: 'Internal server error' },
    501: { status: 'Not Implemented', message: 'Feature not implemented' },
    502: { status: 'Bad Gateway', message: 'Bad gateway' },
    503: { status: 'Service Unavailable', message: 'Service unavailable' },
    504: { status: 'Gateway Timeout', message: 'Gateway timeout' },
    505: { status: 'HTTP Version Not Supported', message: 'HTTP version not supported' },
    511: { status: 'Network Authentication Required', message: 'Network authentication required' }
  };
  
  return statusMessages[code] || { status: 'Unknown', message: 'Unknown status code' };
};

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Simple API for Apple',
    description: 'Get any HTTP status code by visiting /status/:code',
    example: '/status/200',
    supportedCodes: [100, 101, 200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 307, 308, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 422, 429, 500, 501, 502, 503, 504, 505, 511]
  });
});

// Get any status code
app.get('/status/:code', (req, res) => {
  const code = parseInt(req.params.code);
  
  // Validate status code (valid HTTP status codes range from 100-599)
  if (isNaN(code) || code < 100 || code > 599) {
    return res.status(400).json({
      error: 'Invalid status code',
      message: 'Status code must be between 100 and 599'
    });
  }
  
  const statusInfo = getStatusCodeResponse(code);
  
  // Special handling for status codes that should not have a body
  if (code === 204 || code === 304) {
    return res.status(code).end();
  }
  
  res.status(code).json({
    code: code,
    status: statusInfo.status,
    message: statusInfo.message,
    timestamp: new Date().toISOString()
  });
});

// POST endpoint to test status codes
app.post('/status/:code', (req, res) => {
  const code = parseInt(req.params.code);
  
  if (isNaN(code) || code < 100 || code > 599) {
    return res.status(400).json({
      error: 'Invalid status code',
      message: 'Status code must be between 100 and 599'
    });
  }
  
  const statusInfo = getStatusCodeResponse(code);
  
  res.status(code).json({
    code: code,
    status: statusInfo.status,
    message: statusInfo.message,
    receivedData: req.body,
    timestamp: new Date().toISOString()
  });
});

// List all available status codes
app.get('/status-codes', (req, res) => {
  const codes = [100, 101, 200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 307, 308, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 422, 429, 500, 501, 502, 503, 504, 505, 511];
  
  const statusCodesList = codes.map(code => {
    const info = getStatusCodeResponse(code);
    return {
      code: code,
      status: info.status,
      message: info.message
    };
  });
  
  res.status(200).json({
    total: statusCodesList.length,
    codes: statusCodesList
  });
});

// 404 - Route not found
app.use((req, res) => {
  res.status(404).json({
    code: 404,
    status: 'Not Found',
    message: 'The requested endpoint does not exist',
    availableEndpoints: {
      GET: [
        '/',
        '/status/:code (e.g., /status/200)',
        '/status-codes'
      ],
      POST: [
        '/status/:code (e.g., /status/200)'
      ]
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    code: 500,
    status: 'Internal Server Error',
    message: 'An unexpected error occurred',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server is running on http://localhost:${PORT}`);
  console.log(`\n📚 API Documentation:`);
  console.log(`   GET  http://localhost:${PORT}/ - Welcome & documentation`);
  console.log(`   GET  http://localhost:${PORT}/status/:code - Get specific status code (e.g., /status/200)`);
  console.log(`   GET  http://localhost:${PORT}/status-codes - List all supported status codes`);
  console.log(`   POST http://localhost:${PORT}/status/:code - Post data and get status code`);
  console.log(`\n`);
});

module.exports = app;
