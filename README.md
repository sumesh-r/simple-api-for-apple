# Simple API for Apple

A simple Express.js API endpoint that handles all possible HTTP status codes.

## Features

- ✅ Returns all standard HTTP status codes (1xx, 2xx, 3xx, 4xx, 5xx)
- ✅ RESTful endpoints for testing
- ✅ Built with Express.js
- ✅ Easy to use and extend

## Installation

```bash
npm install
```

## Usage

Start the server:

```bash
npm start
```

Or use nodemon for development:

```bash
npm run dev
```

The server will run on `http://localhost:3000`

## API Endpoints

### 1. Welcome & Documentation
```
GET /
```
Returns welcome message and API documentation.

### 2. Get Status Code
```
GET /status/:code
POST /status/:code
```
Returns a response with the specified HTTP status code.

**Examples:**
- `GET /status/200` - Returns 200 OK
- `GET /status/404` - Returns 404 Not Found
- `GET /status/500` - Returns 500 Internal Server Error
- `POST /status/201` - Returns 201 Created with received data

### 3. List All Status Codes
```
GET /status-codes
```
Returns a list of all supported HTTP status codes with descriptions.

## Supported Status Codes

### 1xx - Informational
- 100 Continue
- 101 Switching Protocols

### 2xx - Success
- 200 OK
- 201 Created
- 202 Accepted
- 203 Non-Authoritative Information
- 204 No Content
- 205 Reset Content
- 206 Partial Content

### 3xx - Redirection
- 300 Multiple Choices
- 301 Moved Permanently
- 302 Found
- 303 See Other
- 304 Not Modified
- 305 Use Proxy
- 307 Temporary Redirect
- 308 Permanent Redirect

### 4xx - Client Error
- 400 Bad Request
- 401 Unauthorized
- 402 Payment Required
- 403 Forbidden
- 404 Not Found
- 405 Method Not Allowed
- 406 Not Acceptable
- 407 Proxy Authentication Required
- 408 Request Timeout
- 409 Conflict
- 410 Gone
- 411 Length Required
- 412 Precondition Failed
- 413 Payload Too Large
- 414 URI Too Long
- 415 Unsupported Media Type
- 416 Range Not Satisfiable
- 417 Expectation Failed
- 418 I'm a Teapot
- 422 Unprocessable Entity
- 429 Too Many Requests

### 5xx - Server Error
- 500 Internal Server Error
- 501 Not Implemented
- 502 Bad Gateway
- 503 Service Unavailable
- 504 Gateway Timeout
- 505 HTTP Version Not Supported
- 511 Network Authentication Required

## Example Requests

Using curl:

```bash
# Get 200 OK
curl http://localhost:3000/status/200

# Get 404 Not Found
curl http://localhost:3000/status/404

# Get 500 Internal Server Error
curl http://localhost:3000/status/500

# Get all status codes
curl http://localhost:3000/status-codes

# POST with data
curl -X POST http://localhost:3000/status/201 \
  -H "Content-Type: application/json" \
  -d '{"name":"John","age":30}'
```

## Response Format

For most status codes, the response is JSON:

```json
{
  "code": 200,
  "status": "OK",
  "message": "Request successful",
  "timestamp": "2026-01-09T10:30:00.000Z"
}
```

For POST requests:

```json
{
  "code": 201,
  "status": "Created",
  "message": "Resource created successfully",
  "receivedData": {
    "name": "John",
    "age": 30
  },
  "timestamp": "2026-01-09T10:30:00.000Z"
}
```

## Notes

- Status codes 204 (No Content) and 304 (Not Modified) return no body
- Invalid status codes (outside 100-599 range) return 400 Bad Request
- Routes not found return 404 Not Found with available endpoints

## License

ISC
