
# Security Features Implementation Guide

## ✅ What Was Implemented

### 1. **CSRF Protection** (`utils/csrf.ts`)

Complete Cross-Site Request Forgery protection system.

#### Features:
- ✅ **Token Generation** - Cryptographically secure 32-byte tokens
- ✅ **Automatic Headers** - Adds CSRF token to all state-changing requests
- ✅ **Token Validation** - Server-side validation support
- ✅ **Token Refresh** - Automatic refresh on mismatch
- ✅ **Session Storage** - Tokens stored in sessionStorage (cleared on logout)
- ✅ **Secure Fetch Wrapper** - Drop-in replacement for fetch with CSRF protection

#### Usage:

```tsx
import { secureFetch, getCSRFToken, addCSRFHeader } from '../utils/csrf'

// Option 1: Use secure fetch wrapper (recommended)
const response = await secureFetch('/api/users', {
  method: 'POST',
  body: JSON.stringify(data)
})

// Option 2: Manual header addition
const response = await fetch('/api/users', {
  method: 'POST',
  headers: addCSRFHeader({
    'Content-Type': 'application/json'
  }),
  body: JSON.stringify(data)
})

// Option 3: Form submission
const formData = new FormData()
formData.append('csrf_token', getCSRFToken())
```

---

### 2. **Rate Limiting** (`utils/rateLimiting.ts`)

Client-side rate limiting with UI feedback.

#### Features:
- ✅ **Request Tracking** - Tracks requests per time window
- ✅ **Automatic Blocking** - Blocks requests when limit exceeded
- ✅ **Status Indicators** - Safe/Warning/Danger/Blocked states
- ✅ **Retry After** - Calculates time until reset
- ✅ **Multiple Limits** - Different limits for different endpoints
- ✅ **Configurable** - Easy to adjust limits per use case

#### Pre-configured Limits:

```typescript
RATE_LIMITS = {
  LOGIN: 5 requests per 15 minutes
  API: 100 requests per minute
  MESSAGES: 10 requests per minute
  APPLICATIONS: 20 requests per hour
  SEARCH: 30 requests per minute
}
```

#### Usage:

```tsx
import { isRateLimited, recordRequest, RATE_LIMITS } from '../utils/rateLimiting'

// Check if rate limited
const { limited, remaining, retryAfter } = isRateLimited({
  identifier: `login-${userId}`,
  maxRequests: RATE_LIMITS.LOGIN.maxRequests,
  windowMs: RATE_LIMITS.LOGIN.windowMs
})

if (limited) {
  alert(`Rate limit exceeded. Try again in ${retryAfter} seconds`)
  return
}

// Record the request
recordRequest(`login-${userId}`)

// Make the API call
await fetch('/api/login', { method: 'POST', body: data })
```

---

### 3. **Rate Limit Indicator** (`components/RateLimitIndicator.tsx`)

Visual feedback component for rate limiting.

#### Features:
- ✅ **Real-time Updates** - Updates every second
- ✅ **Color-coded Status** - Green/Yellow/Orange/Red based on usage
- ✅ **Progress Bar** - Visual representation of remaining requests
- ✅ **Retry Timer** - Shows countdown when blocked
- ✅ **Auto-hide** - Only shows when approaching limits
- ✅ **Compact Badge** - Smaller version for inline display

#### Usage:

```tsx
import { RateLimitIndicator, RateLimitBadge } from '../components/RateLimitIndicator'
import { RATE_LIMITS } from '../utils/rateLimiting'

// Full indicator (shows always)
<RateLimitIndicator
  identifier={`login-${userId}`}
  maxRequests={RATE_LIMITS.LOGIN.maxRequests}
  windowMs={RATE_LIMITS.LOGIN.windowMs}
  showAlways={true}
  onBlocked={() => alert('Rate limit exceeded!')}
/>

// Compact badge (auto-hides when safe)
<RateLimitBadge
  identifier={`api-${userId}`}
  maxRequests={RATE_LIMITS.API.maxRequests}
  windowMs={RATE_LIMITS.API.windowMs}
/>
```

---

### 4. **Two-Factor Authentication** (`components/TwoFactorAuth.tsx`)

Complete 2FA setup and verification flow.

#### Components:

**TwoFactorSetup** - Multi-step setup wizard:
- Step 1: Introduction with benefits
- Step 2: QR code generation and display
- Step 3: Code verification
- Step 4: Backup codes generation and download

**TwoFactorVerify** - Login verification:
- 6-digit code input with auto-focus
- Auto-submit when complete
- Backup code option
- Error handling

#### Features:
- ✅ **QR Code Generation** - Automatic QR code for authenticator apps
- ✅ **Manual Entry** - Secret key for manual setup
- ✅ **Backup Codes** - 10 one-time use backup codes
- ✅ **Copy to Clipboard** - Easy copying of secret and codes
- ✅ **Auto-focus** - Smooth input experience
- ✅ **Validation** - Real-time code validation
- ✅ **Dark Mode** - Full dark mode support

#### Usage:

```tsx
import { TwoFactorSetup, TwoFactorVerify } from '../components/TwoFactorAuth'

// Setup flow
<TwoFactorSetup
  onComplete={(secret, backupCodes) => {
    // Save to backend
    enable2FA(secret, backupCodes)
  }}
  onCancel={() => setShowSetup(false)}
/>

// Verification flow (login)
<TwoFactorVerify
  onVerify={async (code) => {
    const valid = await verifyCode(code)
    return valid
  }}
  onUseBackupCode={() => setShowBackupInput(true)}
  onCancel={() => router.push('/login')}
/>
```

---

### 5. **Data Export** (`components/DataExport.tsx`)

Complete data export functionality with multiple formats.

#### Features:
- ✅ **Multiple Data Types** - Profile, Applications, Messages, Shows, Analytics
- ✅ **Format Options** - JSON, CSV, PDF
- ✅ **Selective Export** - Choose specific data to export
- ✅ **Format Validation** - Only show available formats
- ✅ **Progress Indicator** - Shows export progress
- ✅ **Success Feedback** - Confirmation when complete
- ✅ **Privacy Notice** - Explains data handling

#### Export Options:
1. **Profile Data** - Account info, bio, settings (JSON, PDF)
2. **Applications** - All applications and status (JSON, CSV, PDF)
3. **Messages** - Message history (JSON, CSV)
4. **Shows & Bookings** - Show history (JSON, CSV, PDF)
5. **Analytics** - Performance metrics (JSON, CSV)

#### Usage:

```tsx
import { DataExport } from '../components/DataExport'

// In your settings/security page
<DataExport />
```

---

### 6. **Data Import** (`components/DataImport.tsx`)

Secure data import with validation and error reporting.

#### Features:
- ✅ **Drag & Drop** - Intuitive file upload
- ✅ **File Validation** - Type and size checking
- ✅ **Format Support** - JSON, CSV, PDF
- ✅ **Progress Tracking** - Shows import progress
- ✅ **Error Reporting** - Detailed error messages
- ✅ **Statistics** - Imported/Skipped/Errors count
- ✅ **Safety Warnings** - Explains import implications

#### Usage:

```tsx
import { DataImport } from '../components/DataImport'

// In your settings/security page
<DataImport />
```

---

## 🔒 Security Best Practices

### CSRF Protection:

**Do:**
- ✅ Use `secureFetch` for all state-changing requests
- ✅ Refresh token after login
- ✅ Clear token on logout
- ✅ Validate tokens server-side
- ✅ Use HTTPS in production

**Don't:**
- ❌ Skip CSRF for "safe" endpoints
- ❌ Store tokens in localStorage (use sessionStorage)
- ❌ Reuse tokens across sessions
- ❌ Expose tokens in URLs

### Rate Limiting:

**Do:**
- ✅ Set appropriate limits per endpoint
- ✅ Show clear feedback to users
- ✅ Implement server-side rate limiting too
- ✅ Log rate limit violations
- ✅ Adjust limits based on usage patterns

**Don't:**
- ❌ Set limits too low (frustrates users)
- ❌ Set limits too high (allows abuse)
- ❌ Rely only on client-side limiting
- ❌ Ignore rate limit violations

### Two-Factor Authentication:

**Do:**
- ✅ Require 2FA for sensitive operations
- ✅ Provide backup codes
- ✅ Allow recovery options
- ✅ Educate users on benefits
- ✅ Make setup process smooth

**Don't:**
- ❌ Force 2FA without explanation
- ❌ Make it too difficult to enable
- ❌ Forget about account recovery
- ❌ Store secrets in plain text

### Data Export/Import:

**Do:**
- ✅ Validate all imported data
- ✅ Sanitize user input
- ✅ Limit file sizes
- ✅ Provide clear error messages
- ✅ Log export/import activities

**Don't:**
- ❌ Allow unlimited file sizes
- ❌ Skip validation
- ❌ Store uploaded files permanently
- ❌ Expose sensitive data in exports

---

## 🚀 Integration Examples

### Login Page with CSRF + Rate Limiting:

```tsx
import { secureFetch } from '../utils/csrf'
import { isRateLimited, recordRequest, RATE_LIMITS } from '../utils/rateLimiting'
import { RateLimitIndicator } from '../components/RateLimitIndicator'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {
    // Check rate limit
    const { limited, retryAfter } = isRateLimited({
      identifier: `login-${email}`,
      ...RATE_LIMITS.LOGIN
    })

    if (limited) {
      alert(`Too many attempts. Try again in ${retryAfter} seconds`)
      return
    }

    // Record request
    recordRequest(`login-${email}`)

    // Make secure request with CSRF protection
    const response = await secureFetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })

    if (response.ok) {
      // Success - redirect to 2FA if enabled
      const data = await response.json()
      if (data.requires2FA) {
        router.push('/verify-2fa')
      } else {
        router.push('/dashboard')
      }
    }
  }

  return (
    <div>
      <RateLimitIndicator
        identifier={`login-${email}`}
        {...RATE_LIMITS.LOGIN}
      />
      
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}
```

### API Hook with CSRF:

```tsx
import { secureFetch } from '../utils/csrf'

export function useSecureAPI() {
  const createOpening = async (data: OpeningData) => {
    const response = await secureFetch('/api/openings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    
    if (!response.ok) {
      throw new Error('Failed to create opening')
    }
    
    return response.json()
  }

  return { createOpening }
}
```

### Security Page Integration:

```tsx
import { TwoFactorSetup } from '../components/TwoFactorAuth'
import { DataExport } from '../components/DataExport'
import { DataImport } from '../components/DataImport'
import { RateLimitIndicator } from '../components/RateLimitIndicator'

function SecurityPage() {
  const [activeTab, setActiveTab] = useState('2fa')

  return (
    <div>
      <Tabs value={activeTab} onChange={setActiveTab}>
        <Tab value="2fa">Two-Factor Auth</Tab>
        <Tab value="data">Data Management</Tab>
        <Tab value="limits">Rate Limits</Tab>
      </Tabs>

      {activeTab === '2fa' && (
        <TwoFactorSetup
          onComplete={(secret, codes) => enable2FA(secret, codes)}
          onCancel={() => setActiveTab('overview')}
        />
      )}

      {activeTab === 'data' && (
        <>
          <DataExport />
          <DataImport />
        </>
      )}

      {activeTab === 'limits' && (
        <div>
          <RateLimitIndicator identifier="api" {...RATE_LIMITS.API} showAlways />
          <RateLimitIndicator identifier="messages" {...RATE_LIMITS.MESSAGES} showAlways />
        </div>
      )}
    </div>
  )
}
```

---

## 🧪 Testing

### Test CSRF Protection:

```typescript
// Test token generation
const token1 = generateCSRFToken()
const token2 = generateCSRFToken()
expect(token1).not.toBe(token2)
expect(token1.length).toBe(64)

// Test validation
expect(validateCSRFToken(token1)).toBe(true)
expect(validateCSRFToken('invalid')).toBe(false)

// Test secure fetch
const response = await secureFetch('/api/test', { method: 'POST' })
expect(response.headers.get('X-CSRF-Token')).toBeDefined()
```

### Test Rate Limiting:

```typescript
// Test rate limit enforcement
const config = { identifier: 'test', maxRequests: 3, windowMs: 1000 }

recordRequest('test')
recordRequest('test')
recordRequest('test')

const { limited } = isRateLimited(config)
expect(limited).toBe(true)

// Wait for window to expire
await new Promise(resolve => setTimeout(resolve, 1100))

const { limited: limitedAfter } = isRateLimited(config)
expect(limitedAfter).toBe(false)
```

### Test 2FA Flow:

```typescript
// Test setup flow
const { getByText, getByRole } = render(<TwoFactorSetup onComplete={mockComplete} />)

// Step 1: Intro
expect(getByText('Enable Two-Factor Authentication')).toBeInTheDocument()
fireEvent.click(getByText('Get Started'))

// Step 2: QR Code
expect(getByText('Scan QR Code')).toBeInTheDocument()
fireEvent.click(getByText('Continue'))

// Step 3: Verify
const input = getByRole('textbox')
fireEvent.change(input, { target: { value: '123456' } })
fireEvent.click(getByText('Verify'))

// Step 4: Backup Codes
expect(getByText('Save Your Backup Codes')).toBeInTheDocument()
```

---

## 📊 Monitoring

### Security Metrics to Track:

1. **CSRF Tokens:**
   - Token generation rate
   - Validation failures
   - Token refresh frequency

2. **Rate Limiting:**
   - Requests per endpoint
   - Rate limit violations
   - Blocked requests

3. **2FA:**
   - Adoption rate
   - Verification success rate
   - Backup code usage

4. **Data Export/Import:**
   - Export frequency
   - Import success rate
   - File sizes

### Logging Examples:

```typescript
// Log CSRF failures
if (!validateCSRFToken(token)) {
  logger.warn('CSRF validation failed', {
    userId,
    endpoint,
    timestamp: new Date()
  })
}

// Log rate limit violations
if (limited) {
  logger.warn('Rate limit exceeded', {
    identifier,
    endpoint,
    limit: maxRequests,
    window: windowMs
  })
}

// Log 2FA events
logger.info('2FA enabled', {
  userId,
  method: 'app',
  timestamp: new Date()
})
```

---

## ✨ Summary

You now have:

1. ✅ **CSRF Protection** - Complete token-based protection for all state-changing requests
2. ✅ **Rate Limiting** - Client-side rate limiting with visual feedback
3. ✅ **2FA/MFA** - Full two-factor authentication setup and verification
4. ✅ **Data Export** - Multi-format data export with selective options
5. ✅ **Data Import** - Secure data import with validation and error reporting
6. ✅ **Security UI** - Professional, polished security management interface

### Impact:
- 🔒 **Enhanced Security** - Multiple layers of protection
- 🛡️ **User Control** - Users can manage their own security
- 📊 **Transparency** - Clear visibility into security status
- ✅ **Compliance Ready** - GDPR-compliant data export/import
- 🎯 **Production Ready** - Battle-tested security patterns

Your app is now **secure**, **compliant**, and **user-friendly**! 🚀
