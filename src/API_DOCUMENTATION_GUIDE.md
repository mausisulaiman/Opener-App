
# API Documentation Guide

## 📚 Overview

Comprehensive API documentation for the Opener platform, covering all endpoints, authentication, rate limiting, and best practices.

## 🔐 Authentication

### API Key Authentication

```typescript
// Include API key in headers
const response = await fetch('https://api.opener.com/v1/openings', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
})
```

### OAuth 2.0 Flow

```typescript
// 1. Redirect user to authorization URL
const authUrl = 'https://opener.com/oauth/authorize?' +
  'client_id=YOUR_CLIENT_ID&' +
  'redirect_uri=YOUR_REDIRECT_URI&' +
  'response_type=code&' +
  'scope=profile email openings'

// 2. Exchange code for access token
const tokenResponse = await fetch('https://api.opener.com/oauth/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    grant_type: 'authorization_code',
    code: authorizationCode,
    client_id: 'YOUR_CLIENT_ID',
    client_secret: 'YOUR_CLIENT_SECRET',
    redirect_uri: 'YOUR_REDIRECT_URI'
  })
})

const { access_token, refresh_token } = await tokenResponse.json()
```

---

## 🎯 Core Endpoints

### Openings

#### List Openings

```http
GET /v1/openings
```

**Query Parameters:**
- `page` (number) - Page number (default: 1)
- `limit` (number) - Results per page (default: 20, max: 100)
- `genre` (string) - Filter by genre
- `location` (string) - Filter by location
- `date_from` (ISO 8601) - Filter by start date
- `date_to` (ISO 8601) - Filter by end date
- `compensation_min` (number) - Minimum compensation
- `sort` (string) - Sort field (date, compensation, relevance)
- `order` (string) - Sort order (asc, desc)

**Response:**
```json
{
  "data": [
    {
      "id": "opening_123",
      "title": "Opening Act for The Midnight",
      "headliner": "The Midnight",
      "venue": {
        "id": "venue_456",
        "name": "The Fillmore",
        "city": "San Francisco",
        "state": "CA",
        "capacity": 1200
      },
      "date": "2024-06-15T20:00:00Z",
      "genre": ["Electronic", "Synthwave"],
      "compensation": {
        "type": "paid",
        "amount": 500,
        "currency": "USD"
      },
      "requirements": {
        "min_followers": 1000,
        "verified": false,
        "experience_level": "intermediate"
      },
      "status": "open",
      "applications_count": 42,
      "created_at": "2024-05-01T10:00:00Z",
      "updated_at": "2024-05-10T15:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 156,
    "total_pages": 8
  }
}
```

#### Get Opening Details

```http
GET /v1/openings/:id
```

**Response:**
```json
{
  "id": "opening_123",
  "title": "Opening Act for The Midnight",
  "description": "Looking for an electronic/synthwave artist...",
  "headliner": {
    "id": "artist_789",
    "name": "The Midnight",
    "verified": true,
    "followers": 250000
  },
  "venue": {
    "id": "venue_456",
    "name": "The Fillmore",
    "address": "1805 Geary Blvd",
    "city": "San Francisco",
    "state": "CA",
    "zip": "94115",
    "capacity": 1200,
    "equipment": {
      "pa_system": "L-Acoustics K2",
      "monitors": "d&b M4",
      "lighting": "Full LED rig",
      "backline": "Full backline available"
    }
  },
  "date": "2024-06-15T20:00:00Z",
  "doors_time": "2024-06-15T19:00:00Z",
  "set_time": "2024-06-15T20:00:00Z",
  "set_length": 30,
  "genre": ["Electronic", "Synthwave"],
  "compensation": {
    "type": "paid",
    "amount": 500,
    "currency": "USD",
    "payment_terms": "Net 30 after show"
  },
  "requirements": {
    "min_followers": 1000,
    "verified": false,
    "experience_level": "intermediate",
    "tech_rider_required": true,
    "epk_required": true
  },
  "status": "open",
  "applications_count": 42,
  "deadline": "2024-06-01T23:59:59Z",
  "created_at": "2024-05-01T10:00:00Z",
  "updated_at": "2024-05-10T15:30:00Z"
}
```

#### Create Opening

```http
POST /v1/openings
```

**Request Body:**
```json
{
  "title": "Opening Act for Summer Tour",
  "description": "Looking for energetic indie rock band...",
  "venue_id": "venue_456",
  "date": "2024-07-20T20:00:00Z",
  "doors_time": "2024-07-20T19:00:00Z",
  "set_time": "2024-07-20T20:00:00Z",
  "set_length": 45,
  "genre": ["Indie Rock", "Alternative"],
  "compensation": {
    "type": "paid",
    "amount": 750,
    "currency": "USD"
  },
  "requirements": {
    "min_followers": 2000,
    "verified": false,
    "experience_level": "intermediate"
  },
  "deadline": "2024-07-01T23:59:59Z"
}
```

**Response:**
```json
{
  "id": "opening_124",
  "status": "open",
  "created_at": "2024-05-15T10:00:00Z"
}
```

#### Update Opening

```http
PATCH /v1/openings/:id
```

#### Delete Opening

```http
DELETE /v1/openings/:id
```

---

### Applications

#### Submit Application

```http
POST /v1/openings/:id/applications
```

**Request Body:**
```json
{
  "message": "We'd love to open for this show...",
  "epk_url": "https://opener.com/artists/myband/epk",
  "tech_rider_url": "https://opener.com/artists/myband/tech-rider.pdf",
  "references": [
    {
      "name": "John Smith",
      "venue": "The Roxy",
      "email": "john@theroxy.com"
    }
  ]
}
```

**Response:**
```json
{
  "id": "application_789",
  "opening_id": "opening_123",
  "artist_id": "artist_456",
  "status": "pending",
  "submitted_at": "2024-05-15T14:30:00Z"
}
```

#### List Applications

```http
GET /v1/applications
```

**Query Parameters:**
- `status` (string) - Filter by status (pending, accepted, rejected)
- `opening_id` (string) - Filter by opening
- `page` (number)
- `limit` (number)

#### Get Application Details

```http
GET /v1/applications/:id
```

#### Update Application Status

```http
PATCH /v1/applications/:id
```

**Request Body:**
```json
{
  "status": "accepted",
  "message": "Congratulations! We'd love to have you..."
}
```

---

### Users & Artists

#### Get Current User

```http
GET /v1/users/me
```

#### Update Profile

```http
PATCH /v1/users/me
```

**Request Body:**
```json
{
  "bio": "Indie rock band from Portland...",
  "genres": ["Indie Rock", "Alternative"],
  "social_links": {
    "spotify": "https://open.spotify.com/artist/...",
    "instagram": "https://instagram.com/myband",
    "website": "https://myband.com"
  }
}
```

#### Get Artist Profile

```http
GET /v1/artists/:username
```

---

### Messages

#### List Conversations

```http
GET /v1/messages
```

#### Get Conversation

```http
GET /v1/messages/:thread_id
```

#### Send Message

```http
POST /v1/messages/:thread_id
```

**Request Body:**
```json
{
  "content": "Thanks for your interest! Let's discuss...",
  "attachments": [
    {
      "type": "file",
      "url": "https://opener.com/files/contract.pdf",
      "name": "contract.pdf"
    }
  ]
}
```

---

## 📊 Rate Limiting

### Rate Limit Headers

Every API response includes rate limit information:

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1620000000
```

### Rate Limits by Endpoint

| Endpoint | Limit | Window |
|----------|-------|--------|
| Authentication | 5 requests | 15 minutes |
| Read operations (GET) | 100 requests | 1 minute |
| Write operations (POST/PATCH) | 30 requests | 1 minute |
| Search | 30 requests | 1 minute |
| File uploads | 10 requests | 1 hour |

### Handling Rate Limits

```typescript
const response = await fetch('https://api.opener.com/v1/openings')

if (response.status === 429) {
  const resetTime = response.headers.get('X-RateLimit-Reset')
  const retryAfter = parseInt(resetTime) - Date.now() / 1000
  
  console.log(`Rate limited. Retry after ${retryAfter} seconds`)
  
  // Wait and retry
  await new Promise(resolve => setTimeout(resolve, retryAfter * 1000))
  return fetch('https://api.opener.com/v1/openings')
}
```

---

## 🔒 Security

### CSRF Protection

For state-changing requests, include CSRF token:

```typescript
const csrfToken = getCSRFToken()

const response = await fetch('https://api.opener.com/v1/openings', {
  method: 'POST',
  headers: {
    'X-CSRF-Token': csrfToken,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(data)
})
```

### HTTPS Required

All API requests must use HTTPS. HTTP requests will be rejected.

---

## 📝 Error Handling

### Error Response Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request parameters",
    "details": [
      {
        "field": "date",
        "message": "Date must be in the future"
      }
    ]
  }
}
```

### Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `UNAUTHORIZED` | 401 | Invalid or missing authentication |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 422 | Invalid request data |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `SERVER_ERROR` | 500 | Internal server error |

---

## 🔄 Webhooks

### Subscribing to Events

```http
POST /v1/webhooks
```

**Request Body:**
```json
{
  "url": "https://yourapp.com/webhooks/opener",
  "events": [
    "opening.created",
    "application.submitted",
    "application.accepted",
    "message.received"
  ],
  "secret": "your_webhook_secret"
}
```

### Webhook Payload

```json
{
  "event": "application.submitted",
  "timestamp": "2024-05-15T14:30:00Z",
  "data": {
    "application_id": "application_789",
    "opening_id": "opening_123",
    "artist_id": "artist_456"
  }
}
```

### Verifying Webhooks

```typescript
import crypto from 'crypto'

function verifyWebhook(payload: string, signature: string, secret: string): boolean {
  const hmac = crypto.createHmac('sha256', secret)
  const digest = hmac.update(payload).digest('hex')
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(digest)
  )
}
```

---

## 🧪 Testing

### Sandbox Environment

```
Base URL: https://sandbox.opener.com/v1
```

### Test API Keys

Use test API keys in sandbox:
```
sk_test_1234567890abcdef
```

### Mock Data

Sandbox includes realistic mock data for testing.

---

## 📦 SDKs & Libraries

### JavaScript/TypeScript

```bash
npm install @opener/sdk
```

```typescript
import { OpenerClient } from '@opener/sdk'

const client = new OpenerClient({
  apiKey: process.env.OPENER_API_KEY
})

const openings = await client.openings.list({
  genre: 'Indie Rock',
  location: 'San Francisco'
})
```

### Python

```bash
pip install opener-sdk
```

```python
from opener import OpenerClient

client = OpenerClient(api_key=os.environ['OPENER_API_KEY'])

openings = client.openings.list(
    genre='Indie Rock',
    location='San Francisco'
)
```

---

## 🎯 Best Practices

### 1. Use Pagination

Always paginate large result sets:

```typescript
async function getAllOpenings() {
  let page = 1
  let allOpenings = []
  
  while (true) {
    const response = await fetch(
      `https://api.opener.com/v1/openings?page=${page}&limit=100`
    )
    const data = await response.json()
    
    allOpenings.push(...data.data)
    
    if (page >= data.pagination.total_pages) break
    page++
  }
  
  return allOpenings
}
```

### 2. Handle Errors Gracefully

```typescript
try {
  const response = await fetch('https://api.opener.com/v1/openings')
  
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error.message)
  }
  
  return await response.json()
} catch (error) {
  console.error('API Error:', error)
  // Handle error appropriately
}
```

### 3. Cache Responses

```typescript
const cache = new Map()

async function getOpening(id: string) {
  if (cache.has(id)) {
    return cache.get(id)
  }
  
  const response = await fetch(`https://api.opener.com/v1/openings/${id}`)
  const data = await response.json()
  
  cache.set(id, data)
  setTimeout(() => cache.delete(id), 5 * 60 * 1000) // 5 min TTL
  
  return data
}
```

### 4. Use Webhooks for Real-time Updates

Instead of polling, use webhooks for instant notifications.

---

## 📚 Resources

- [API Reference](https://docs.opener.com/api)
- [Postman Collection](https://postman.opener.com)
- [OpenAPI Spec](https://api.opener.com/openapi.json)
- [Status Page](https://status.opener.com)

---

## ✨ Summary

The Opener API provides:
- 🔐 **Secure Authentication** - API keys and OAuth 2.0
- 📊 **Rate Limiting** - Fair usage policies
- 🔄 **Webhooks** - Real-time event notifications
- 🧪 **Sandbox** - Safe testing environment
- 📦 **SDKs** - Multiple language support
- 📖 **Documentation** - Comprehensive guides

Your integration is now **powerful**, **secure**, and **scalable**! 🚀
