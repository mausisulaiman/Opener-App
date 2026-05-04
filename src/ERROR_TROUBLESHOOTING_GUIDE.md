
# 🚨 Error Troubleshooting Guide

## HTTP 520 Error - Web Server Connection Error

### What is a 520 Error?

**520 Error** is a CloudFlare-specific error that means:
> "CloudFlare was able to connect to the origin server, but the origin server returned an unexpected or invalid response."

This is **NOT a frontend code issue** - it's a server/infrastructure problem.

---

## 🔍 Diagnosing 520 Errors

### Common Causes

1. **Origin Server Down**
   - Backend server crashed
   - Server overloaded
   - Out of memory

2. **Firewall/Security Rules**
   - CloudFlare IP blocked by server firewall
   - Rate limiting triggered
   - DDoS protection activated

3. **SSL/TLS Issues**
   - Certificate expired
   - SSL handshake failed
   - Mixed SSL modes

4. **Application Errors**
   - Unhandled exceptions
   - Infinite loops
   - Memory leaks

5. **Timeout Issues**
   - Request taking too long
   - Database connection timeout
   - External API timeout

---

## 🛠️ Immediate Fixes

### Step 1: Check Server Status

```bash
# Check if server is responding
curl -I https://api.opener.com

# Expected: 200 OK
# If 520: Server issue confirmed
```

### Step 2: Check CloudFlare Status

1. Login to CloudFlare dashboard
2. Go to Analytics > Traffic
3. Check for error spikes
4. Review Firewall Events

### Step 3: Check Origin Server Logs

```bash
# SSH into your server
ssh user@your-server.com

# Check application logs
tail -f /var/log/app.log

# Check system logs
tail -f /var/log/syslog

# Check nginx/apache logs
tail -f /var/log/nginx/error.log
```

### Step 4: Restart Services

```bash
# Restart application
pm2 restart all
# or
systemctl restart your-app

# Restart web server
systemctl restart nginx
# or
systemctl restart apache2

# Clear cache
redis-cli FLUSHALL
```

---

## 🔧 Permanent Solutions

### Solution 1: Whitelist CloudFlare IPs

Add CloudFlare IPs to your firewall whitelist:

```bash
# For Ubuntu/Debian with UFW
# Get CloudFlare IPs from: https://www.cloudflare.com/ips/

# IPv4
ufw allow from 173.245.48.0/20
ufw allow from 103.21.244.0/22
ufw allow from 103.22.200.0/22
# ... add all CloudFlare IPs

# IPv6
ufw allow from 2400:cb00::/32
ufw allow from 2606:4700::/32
# ... add all CloudFlare IPs
```

### Solution 2: Fix SSL Configuration

**CloudFlare SSL Settings:**
1. Go to SSL/TLS tab
2. Set to "Full (strict)" if you have valid SSL
3. Or "Full" if using self-signed certificate
4. Never use "Flexible" for production

**Nginx SSL Config:**
```nginx
server {
    listen 443 ssl http2;
    server_name api.opener.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    
    # Rest of config...
}
```

### Solution 3: Increase Timeouts

**Nginx:**
```nginx
# /etc/nginx/nginx.conf
http {
    proxy_connect_timeout 600;
    proxy_send_timeout 600;
    proxy_read_timeout 600;
    send_timeout 600;
}
```

**CloudFlare:**
- Free plan: 100 seconds max
- Paid plans: 600 seconds max
- Consider upgrading if needed

### Solution 4: Add Error Handling

**Backend (Node.js/Express):**
```javascript
// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err)
  
  // Don't send stack trace to client
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  })
})

// Uncaught exception handler
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err)
  // Log to error tracking service
  // Gracefully shutdown
  process.exit(1)
})

// Unhandled rejection handler
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason)
  // Log to error tracking service
})
```

### Solution 5: Implement Health Checks

**Add Health Check Endpoint:**
```javascript
// /health endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
  })
})
```

**Monitor with UptimeRobot:**
1. Create account at uptimerobot.com
2. Add monitor for https://api.opener.com/health
3. Set check interval: 5 minutes
4. Add alert contacts

---

## 🚨 Other Common Errors

### 502 Bad Gateway

**Cause:** Backend server not responding

**Fix:**
```bash
# Check if backend is running
ps aux | grep node

# Restart backend
pm2 restart all

# Check backend logs
pm2 logs
```

### 503 Service Unavailable

**Cause:** Server overloaded or maintenance

**Fix:**
- Scale up server resources
- Add load balancer
- Implement rate limiting
- Enable caching

### 504 Gateway Timeout

**Cause:** Request took too long

**Fix:**
- Optimize slow database queries
- Add database indexes
- Implement caching
- Increase timeout limits

### CORS Errors

**Cause:** Cross-Origin Resource Sharing not configured

**Fix:**
```javascript
// Express CORS setup
const cors = require('cors')

app.use(cors({
  origin: [
    'https://opener.com',
    'https://www.opener.com',
    process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : null
  ].filter(Boolean),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
```

---

## 📊 Monitoring & Prevention

### Set Up Monitoring

**1. Error Tracking (Sentry)**
```javascript
import * as Sentry from '@sentry/node'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1,
})

// Capture errors
try {
  // code
} catch (error) {
  Sentry.captureException(error)
}
```

**2. Performance Monitoring**
```javascript
// Track slow endpoints
app.use((req, res, next) => {
  const start = Date.now()
  
  res.on('finish', () => {
    const duration = Date.now() - start
    
    if (duration > 1000) {
      console.warn(`Slow request: ${req.method} ${req.path} took ${duration}ms`)
    }
  })
  
  next()
})
```

**3. Server Monitoring**
```bash
# Install monitoring tools
npm install pm2 -g

# Start with monitoring
pm2 start app.js --name "opener-api" --watch

# Monitor
pm2 monit

# Set up auto-restart on crash
pm2 startup
pm2 save
```

### Implement Circuit Breaker

```javascript
// Prevent cascade failures
class CircuitBreaker {
  constructor(threshold = 5, timeout = 60000) {
    this.failureCount = 0
    this.threshold = threshold
    this.timeout = timeout
    this.state = 'CLOSED' // CLOSED, OPEN, HALF_OPEN
    this.nextAttempt = Date.now()
  }

  async execute(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN')
      }
      this.state = 'HALF_OPEN'
    }

    try {
      const result = await fn()
      this.onSuccess()
      return result
    } catch (error) {
      this.onFailure()
      throw error
    }
  }

  onSuccess() {
    this.failureCount = 0
    this.state = 'CLOSED'
  }

  onFailure() {
    this.failureCount++
    if (this.failureCount >= this.threshold) {
      this.state = 'OPEN'
      this.nextAttempt = Date.now() + this.timeout
    }
  }
}

// Usage
const breaker = new CircuitBreaker()

app.get('/api/data', async (req, res) => {
  try {
    const data = await breaker.execute(() => fetchExternalAPI())
    res.json(data)
  } catch (error) {
    res.status(503).json({ error: 'Service temporarily unavailable' })
  }
})
```

---

## 🔍 Debugging Checklist

When you encounter a 520 error:

- [ ] Check CloudFlare status page
- [ ] Check origin server is running
- [ ] Review server logs
- [ ] Check SSL certificate validity
- [ ] Verify firewall rules
- [ ] Check database connections
- [ ] Review recent deployments
- [ ] Check server resources (CPU, memory, disk)
- [ ] Test direct connection (bypass CloudFlare)
- [ ] Check for DDoS attacks
- [ ] Review error tracking dashboard
- [ ] Check third-party API status

---

## 🚀 Quick Recovery Steps

### Emergency Response

1. **Immediate:**
   ```bash
   # Restart services
   pm2 restart all
   systemctl restart nginx
   ```

2. **If Still Down:**
   ```bash
   # Rollback to previous version
   git checkout previous-stable-tag
   npm install
   npm run build
   pm2 restart all
   ```

3. **If Critical:**
   - Enable CloudFlare "Under Attack Mode"
   - Put up maintenance page
   - Scale up server resources
   - Contact hosting provider support

### Maintenance Page

**Create maintenance.html:**
```html
<!DOCTYPE html>
<html>
<head>
  <title>Maintenance - Opener</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-align: center;
      padding: 20px;
    }
    .container {
      max-width: 500px;
    }
    h1 {
      font-size: 3rem;
      margin: 0 0 1rem;
    }
    p {
      font-size: 1.25rem;
      opacity: 0.9;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🛠️ Under Maintenance</h1>
    <p>We're making Opener even better!</p>
    <p>We'll be back shortly.</p>
  </div>
</body>
</html>
```

**Enable in CloudFlare:**
1. Page Rules > Create Page Rule
2. URL: `*opener.com/*`
3. Setting: "Forwarding URL" to maintenance page
4. Or use CloudFlare Workers for dynamic maintenance mode

---

## 📞 Support Contacts

### When to Contact Support

**Hosting Provider:**
- Server hardware issues
- Network connectivity problems
- DDoS attacks

**CloudFlare:**
- SSL certificate issues
- DNS problems
- WAF false positives

**Database Provider:**
- Connection issues
- Performance problems
- Data corruption

---

## ✅ Prevention Best Practices

1. **Always test in staging first**
2. **Implement gradual rollouts**
3. **Monitor error rates continuously**
4. **Set up alerts for anomalies**
5. **Keep dependencies updated**
6. **Regular security audits**
7. **Backup database regularly**
8. **Document all configurations**
9. **Have rollback plan ready**
10. **Practice incident response**

---

## 🎯 Summary

**520 Error = Server Problem, Not Frontend**

**Quick Fix:**
1. Restart backend services
2. Check server logs
3. Verify CloudFlare settings
4. Contact hosting support if needed

**Long-term:**
1. Implement monitoring
2. Set up alerts
3. Add health checks
4. Improve error handling
5. Document procedures

---

**Your frontend code is fine! Focus on server infrastructure to resolve 520 errors.**

For deployment issues, refer to **DEPLOYMENT_GUIDE.md**.  
For monitoring setup, refer to **ERROR_MONITORING_GUIDE.md**.
