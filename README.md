# Hello Ping v1 - Backend

Minimal ping service backend for the hello-ping-v1 project.

## Overview

This is a Node.js/Express backend that provides two public API endpoints:
- `GET /api/ping` - Returns a ping response with service identifier
- `GET /api/health` - Returns health status of the service

## API Documentation

### GET /api/ping
**Description**: Returns a predefined JSON response

**Response (200)**:
```json
{
  "message": "pong",
  "service": "hello-ping-v1"
}
```

**Error Response (500)**:
```json
{
  "error": "Internal Server Error",
  "message": "Internal server error",
  "error_code": "server_error"
}
```

### GET /api/health
**Description**: Returns health status of the service

**Response (200)**:
```json
{
  "status": "ok"
}
```

**Error Response (500)**:
```json
{
  "error": "Internal Server Error",
  "message": "Health check failed",
  "error_code": "health_check_failed"
}
```

## Setup and Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hello-ping-v1-be
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the server**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:3001` by default.

## Development

### Project Structure
```
backend/
├── src/
│   ├── index.js          # Main server entry point
│   ├── routes/
│   │   ├── ping.js      # Ping endpoint routes
│   │   └── health.js    # Health endpoint routes
│   └── middleware/      # Custom middleware (future)
├── package.json
├── README.md
└── .gitignore
```

### Environment Variables
- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment (development/production)

### Scripts
- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with nodemon
- `npm test` - Run tests (to be implemented)

## Features

- **CORS enabled**: Configured to allow requests from `http://localhost:3000`
- **Request logging**: Uses morgan for HTTP request logging
- **Error handling**: Structured error responses with error codes
- **Health checks**: Basic system health monitoring

## Testing

To test the endpoints:

1. Start the server: `npm run dev`
2. Test ping endpoint:
   ```bash
   curl http://localhost:3001/api/ping
   ```
3. Test health endpoint:
   ```bash
   curl http://localhost:3001/api/health
   ```

## Deployment

This is a stateless service that can be deployed to any Node.js hosting platform:

1. **Build/Runtime**: Node.js 14+
2. **Dependencies**: See `package.json`
3. **Port binding**: Listens on `PORT` environment variable or 3001

## License

MIT
