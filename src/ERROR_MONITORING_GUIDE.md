
# Error Monitoring & Logging Guide

## 📚 Overview

Complete guide for error monitoring, logging, and debugging in production.

---

## 🚀 Quick Start

### Installation

```bash
# Install Sentry
npm install @sentry/react @sentry/tracing

# Install LogRocket (optional)
npm install logrocket
```

### Environment Variables

```bash
# .env.production
REACT_APP_SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
REACT_APP_LOGROCKET_APP_ID=your-app-id/project-name
REACT_APP_VERSION=1.0.0
```

---

## 🔧 Setup

### Initialize in Entry Point

```typescript
// index.tsx
import { initializeErrorLogging } from './utils/errorLogging'

// Initialize error logging before rendering
initializeErrorLogging()

// Then render app
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

### Set User Context

```typescript
import { setUserContext, clearUserContext } from './utils/errorLogging'

// After login
function handleLogin(user) {
  setUserContext({
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
  })
}

// On logout
function handleLogout() {
  clearUserContext()
}
```

---

## 📝 Logging Errors

### Manual Error Logging

```typescript
import { logError, logWarning, logInfo } from './utils/errorLogging'

// Log error
try {
  await riskyOperation()
} catch (error) {
  logError(error, {
    component: 'PaymentForm',
    action: 'process_payment',
    metadata: {
      amount: 100,
      currency: 'USD',
    },
  })
}

// Log warning
logWarning('Rate limit approaching', {
  component: 'API',
  metadata: {
    remaining: 5,
    limit: 100,
  },
})

// Log info
logInfo('User completed onboarding', {
  userId: user.id,
  step: 'profile_setup',
})
```

### Automatic Error Catching

```typescript
import { withErrorHandling } from './utils/errorLogging'

// Wrap async functions
const fetchData = withErrorHandling(
  async (id: string) => {
    const response = await fetch(`/api/data/${id}`)
    return response.json()
  },
  {
    component: 'DataFetcher',
    action: 'fetch_data',
  }
)

// Use normally - errors are automatically logged
try {
  const data = await fetchData('123')
} catch (error) {
  // Error already logged to Sentry/LogRocket
  showErrorToUser(error)
}
```

---

## 🎯 Error Boundaries

### Basic Error Boundary

```typescript
import { ErrorBoundary } from './components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <YourApp />
    </ErrorBoundary>
  )
}
```

### Nested Error Boundaries

```typescript
function Dashboard() {
  return (
    <ErrorBoundary componentName="Dashboard">
      <Header />
      
      <ErrorBoundary componentName="Sidebar">
        <Sidebar />
      </ErrorBoundary>
      
      <ErrorBoundary componentName="MainContent">
        <MainContent />
      </ErrorBoundary>
    </ErrorBoundary>
  )
}
```

### Error Boundary with Reset Keys

```typescript
function UserProfile({ userId }) {
  return (
    <ErrorBoundary
      resetKeys={[userId]}
      componentName="UserProfile"
    >
      <ProfileContent userId={userId} />
    </ErrorBoundary>
  )
}
// Error boundary resets when userId changes
```

### Custom Error Fallback

```typescript
function CustomFallback({ error, resetError }) {
  return (
    <div className="error-container">
      <h2>Profile Failed to Load</h2>
      <p>{error.message}</p>
      <button onClick={resetError}>Try Again</button>
      <button onClick={() => window.location.href = '/dashboard'}>
        Go to Dashboard
      </button>
    </div>
  )
}

<ErrorBoundary fallback={<CustomFallback />}>
  <UserProfile />
</ErrorBoundary>
```

### HOC Pattern

```typescript
import { withErrorBoundary } from './components/ErrorBoundary'

const SafeComponent = withErrorBoundary(MyComponent, {
  componentName: 'MyComponent',
  onError: (error, errorInfo) => {
    console.log('Component crashed:', error)
  },
})
```

---

## 📊 Tracking Events

### User Actions

```typescript
import { trackEvent, addBreadcrumb } from './utils/errorLogging'

// Track important events
function handlePurchase(item) {
  trackEvent('purchase_completed', {
    itemId: item.id,
    price: item.price,
    currency: 'USD',
  })
}

// Add breadcrumbs for debugging
function handleNavigation(page) {
  addBreadcrumb(`Navigated to ${page}`, 'navigation', {
    page,
    timestamp: Date.now(),
  })
}
```

### Performance Metrics

```typescript
import { logPerformanceMetric, startTransaction } from './utils/errorLogging'

// Track performance
function trackPageLoad() {
  const navigation = performance.getEntriesByType('navigation')[0]
  
  logPerformanceMetric({
    name: 'page_load',
    value: navigation.loadEventEnd - navigation.fetchStart,
    rating: navigation.loadEventEnd - navigation.fetchStart < 3000 
      ? 'good' 
      : 'poor',
  })
}

// Track transactions
async function fetchUserData() {
  const transaction = startTransaction('fetch_user_data', 'http')
  
  try {
    const response = await fetch('/api/user')
    const data = await response.json()
    transaction.finish()
    return data
  } catch (error) {
    transaction.finish()
    throw error
  }
}
```

---

## 🔍 API Error Handling

### Automatic API Error Logging

```typescript
import { handleAPIError } from './utils/errorLogging'

async function apiRequest(endpoint, options) {
  try {
    const response = await fetch(endpoint, options)
    
    if (!response.ok) {
      handleAPIError(response, endpoint, options.method)
    }
    
    return response.json()
  } catch (error) {
    handleAPIError(error, endpoint, options.method)
    throw error
  }
}
```

### Network Error Handling

```typescript
import { handleNetworkError } from './utils/errorLogging'

async function fetchData() {
  try {
    const response = await fetch('/api/data')
    return response.json()
  } catch (error) {
    handleNetworkError(error, {
      component: 'DataFetcher',
      action: 'fetch_data',
    })
    throw error
  }
}
```

---

## 🎨 User-Facing Error Messages

### Error Display Component

```typescript
function ErrorMessage({ error, onRetry }) {
  const userMessage = getUserFriendlyMessage(error)
  
  return (
    <div className="error-message">
      <AlertCircle className="icon" />
      <div>
        <h3>Something went wrong</h3>
        <p>{userMessage}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry}>Try Again</button>
      )}
    </div>
  )
}

function getUserFriendlyMessage(error) {
  if (error.status === 404) {
    return "We couldn't find what you're looking for."
  }
  if (error.status === 403) {
    return "You don't have permission to access this."
  }
  if (error.status >= 500) {
    return "Our servers are having issues. Please try again later."
  }
  return "An unexpected error occurred. Please try again."
}
```

---

## 📈 Monitoring Dashboard

### Sentry Dashboard

**Key Metrics to Monitor:**
- Error rate (errors per minute)
- Affected users
- Most common errors
- Error trends over time
- Browser/OS distribution
- Release health

**Setting up Alerts:**
```typescript
// Sentry will alert when:
// - Error rate exceeds threshold
// - New error types appear
// - Specific errors occur
// - Release has issues
```

### LogRocket Dashboard

**Key Features:**
- Session replay
- Console logs
- Network requests
- Redux actions
- User identification
- Custom events

**Filtering Sessions:**
```typescript
// Filter by:
// - User ID
// - Error occurred
// - Custom events
// - URL visited
// - Time range
```

---

## 🐛 Debugging Production Issues

### Using Session Replay

1. **Find Error in Sentry**
   - View error details
   - Click LogRocket session URL
   - Watch session replay

2. **Analyze Session**
   - See user actions before error
   - Check console logs
   - Review network requests
   - Inspect Redux state

### Using Breadcrumbs

```typescript
// Add detailed breadcrumbs
addBreadcrumb('Form validation started', 'validation', {
  formId: 'payment-form',
  fields: ['email', 'cardNumber'],
})

addBreadcrumb('API call initiated', 'http', {
  endpoint: '/api/payment',
  method: 'POST',
})

// View in Sentry error details
```

---

## 🔒 Privacy & Security

### Sanitizing Sensitive Data

```typescript
// Already configured in errorLogging.ts
// - Authorization headers redacted
// - Tokens removed from responses
// - Personal data masked in replays
```

### GDPR Compliance

```typescript
import { clearUserContext } from './utils/errorLogging'

// On user data deletion request
function handleDataDeletion(userId) {
  // Clear from error monitoring
  clearUserContext()
  
  // Request deletion from Sentry/LogRocket
  // (contact support for complete deletion)
}
```

---

## 📊 Error Metrics

### Key Metrics to Track

1. **Error Rate**
   - Total errors per time period
   - Errors per user
   - Error rate by page/feature

2. **Error Impact**
   - Number of affected users
   - Critical vs non-critical errors
   - Error resolution time

3. **Error Trends**
   - New vs recurring errors
   - Error rate by release
   - Error patterns over time

### Setting Goals

```typescript
// Target metrics
const errorMetrics = {
  errorRate: '< 1% of requests',
  criticalErrors: '< 0.1% of requests',
  resolutionTime: '< 24 hours for critical',
  affectedUsers: '< 5% of active users',
}
```

---

## 🧪 Testing Error Logging

### Test Error Logging

```typescript
import { logError } from './utils/errorLogging'

describe('Error Logging', () => {
  it('logs errors to Sentry', () => {
    const error = new Error('Test error')
    const mockCaptureException = jest.fn()
    
    // Mock Sentry
    jest.mock('@sentry/react', () => ({
      captureException: mockCaptureException,
    }))
    
    logError(error)
    
    expect(mockCaptureException).toHaveBeenCalledWith(error)
  })
})
```

### Test Error Boundaries

```typescript
import { render, screen } from '@testing-library/react'
import { ErrorBoundary } from './ErrorBoundary'

describe('ErrorBoundary', () => {
  it('catches errors', () => {
    const ThrowError = () => {
      throw new Error('Test error')
    }
    
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
  })
})
```

---

## 🎯 Best Practices

### 1. Log Contextual Information

```typescript
// ❌ Bad - No context
logError(error)

// ✅ Good - Rich context
logError(error, {
  component: 'PaymentForm',
  action: 'submit_payment',
  userId: user.id,
  metadata: {
    amount: 100,
    paymentMethod: 'card',
  },
})
```

### 2. Use Appropriate Log Levels

```typescript
// Error - Something broke
logError(new Error('Payment failed'))

// Warning - Something might be wrong
logWarning('Rate limit at 90%')

// Info - Normal operation
logInfo('User completed checkout')
```

### 3. Don't Log Sensitive Data

```typescript
// ❌ Bad - Logs password
logError(error, {
  formData: {
    email: 'user@example.com',
    password: 'secret123',
  },
})

// ✅ Good - Sanitized
logError(error, {
  formData: {
    email: 'user@example.com',
    password: '[REDACTED]',
  },
})
```

### 4. Add Breadcrumbs Liberally

```typescript
// Add breadcrumbs for user journey
addBreadcrumb('Page loaded', 'navigation')
addBreadcrumb('Form opened', 'user_action')
addBreadcrumb('Field validated', 'validation')
addBreadcrumb('API called', 'http')
// When error occurs, full context is available
```

### 5. Monitor Error Trends

```typescript
// Set up alerts for:
// - Sudden spike in errors
// - New error types
// - Errors affecting many users
// - Critical path failures
```

---

## 📚 Resources

- [Sentry Documentation](https://docs.sentry.io/)
- [LogRocket Documentation](https://docs.logrocket.com/)
- [Error Monitoring Best Practices](https://sentry.io/resources/error-monitoring-best-practices/)

---

## ✨ Summary

You now have:

1. ✅ **Complete Error Logging** - Sentry and LogRocket integration
2. ✅ **Error Boundaries** - Graceful error handling with fallback UI
3. ✅ **Event Tracking** - User actions and performance metrics
4. ✅ **Production Debugging** - Session replay and breadcrumbs
5. ✅ **Privacy Controls** - Data sanitization and GDPR compliance
6. ✅ **Testing Setup** - Unit tests for error handling

Your error monitoring is now **comprehensive**, **privacy-conscious**, and **production-ready**! 🚀
