
# Analytics & Accessibility Guide

## 📚 Overview

Complete guide for analytics tracking, conversion funnels, A/B testing, and accessibility features.

---

## 📊 Analytics Integration

### Setup

```bash
# Install analytics libraries
npm install @analytics/google-analytics @analytics/mixpanel amplitude-js
```

### Environment Variables

```bash
# .env.production
REACT_APP_GA_ID=G-XXXXXXXXXX
REACT_APP_MIXPANEL_TOKEN=your_mixpanel_token
REACT_APP_AMPLITUDE_KEY=your_amplitude_key
```

### Initialize Analytics

```typescript
// index.tsx
import { initializeAnalytics } from './lib/analytics'

// Initialize before rendering
initializeAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <App />
)
```

---

## 🎯 Event Tracking

### Basic Event Tracking

```typescript
import { useEventTracking } from '../hooks/useAnalytics'

function MyComponent() {
  const { track } = useEventTracking()

  const handleClick = () => {
    track('button_click', {
      button_name: 'Apply Now',
      opening_id: '123',
    })
  }

  return <button onClick={handleClick}>Apply Now</button>
}
```

### Page View Tracking

```typescript
import { usePageTracking } from '../hooks/useAnalytics'

function App() {
  // Automatically tracks page views on route change
  usePageTracking()

  return <Router>...</Router>
}
```

### User Identification

```typescript
import { useUserTracking } from '../hooks/useAnalytics'

function LoginSuccess({ user }) {
  const { identify } = useUserTracking()

  useEffect(() => {
    identify(user.id, {
      email: user.email,
      username: user.username,
      role: user.role,
      plan: user.plan,
    })
  }, [user])

  return <div>Welcome!</div>
}
```

---

## 🛒 E-commerce Tracking

### Product Views

```typescript
import { useEcommerceTracking } from '../hooks/useAnalytics'

function OpeningCard({ opening }) {
  const { trackProductView } = useEcommerceTracking()

  useEffect(() => {
    trackProductView({
      id: opening.id,
      name: opening.title,
      price: opening.compensation,
      category: opening.genre,
    })
  }, [opening])

  return <div>{opening.title}</div>
}
```

### Purchase Tracking

```typescript
function CheckoutSuccess({ transaction }) {
  const { trackPurchase } = useEcommerceTracking()

  useEffect(() => {
    trackPurchase(
      transaction.id,
      transaction.items,
      transaction.total,
      {
        payment_method: transaction.paymentMethod,
        shipping: transaction.shipping,
      }
    )
  }, [transaction])

  return <div>Thank you for your purchase!</div>
}
```

---

## 📈 Conversion Funnel Tracking

### Define Funnels

```typescript
import { FUNNELS, FunnelTracker } from '../lib/conversionFunnel'

// Predefined funnels
const signupFunnel = FUNNELS.SIGNUP
const applicationFunnel = FUNNELS.APPLICATION
const bookingFunnel = FUNNELS.BOOKING
const upgradeFunnel = FUNNELS.UPGRADE
```

### Track Funnel Progress

```typescript
import { useFunnelTracking } from '../lib/conversionFunnel'

function SignupFlow() {
  const funnel = useFunnelTracking('signup')

  useEffect(() => {
    funnel.enterStep('view_signup_page')
  }, [])

  const handleStartSignup = () => {
    funnel.enterStep('start_signup')
  }

  const handleComplete = () => {
    funnel.completeStep('signup_complete')
    funnel.complete({ source: 'landing_page' })
  }

  return (
    <div>
      <button onClick={handleStartSignup}>Sign Up</button>
    </div>
  )
}
```

### Track Abandonment

```typescript
function ApplicationForm() {
  const funnel = useFunnelTracking('application')

  useEffect(() => {
    funnel.enterStep('start_application')

    return () => {
      // Track abandonment on unmount
      funnel.abandon('start_application', 'navigated_away')
    }
  }, [])

  return <form>...</form>
}
```

---

## 🧪 A/B Testing

### Define Experiments

```typescript
import { Experiment } from '../lib/abTesting'

const pricingExperiment: Experiment = {
  id: 'pricing_layout_v2',
  name: 'Pricing Page Layout',
  variants: [
    { id: 'control', name: 'Original', weight: 50 },
    { id: 'variant_a', name: 'Simplified', weight: 50 },
  ],
  trafficAllocation: 100, // 100% of users
}
```

### Use Experiments

```typescript
import { useExperiment } from '../lib/abTesting'

function PricingPage() {
  const { variant, trackConversion } = useExperiment(pricingExperiment)

  const handleUpgrade = () => {
    trackConversion('upgrade_click', 29.99)
  }

  if (variant.id === 'variant_a') {
    return <SimplifiedPricing onUpgrade={handleUpgrade} />
  }

  return <OriginalPricing onUpgrade={handleUpgrade} />
}
```

### Feature Flags

```typescript
import { isFeatureEnabled } from '../lib/abTesting'

const newFeature = {
  id: 'new_dashboard',
  enabled: true,
  rolloutPercentage: 50, // 50% rollout
}

function Dashboard() {
  const showNewDashboard = isFeatureEnabled(newFeature, user.id)

  if (showNewDashboard) {
    return <NewDashboard />
  }

  return <OldDashboard />
}
```

---

## ♿ Accessibility Features

### Accessibility Menu Integration

```typescript
// App.tsx
import { AccessibilityMenu } from './components/AccessibilityMenu'

function App() {
  return (
    <div>
      <AccessibilityMenu />
      <YourApp />
    </div>
  )
}
```

### Focus Management

```typescript
import { useFocusManagement } from '../hooks/useFocusManagement'

function Modal({ isOpen, onClose }) {
  const { containerRef } = useFocusManagement({
    isOpen,
    onClose,
    trapFocus: true,
    autoFocus: true,
    restoreFocus: true,
  })

  if (!isOpen) return null

  return (
    <div ref={containerRef} role="dialog" aria-modal="true">
      <h2>Modal Title</h2>
      <button onClick={onClose}>Close</button>
    </div>
  )
}
```

### Keyboard Shortcuts

```typescript
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts'

function MyComponent() {
  useKeyboardShortcuts([
    {
      keys: ['cmd', 's'],
      callback: handleSave,
      description: 'Save',
    },
    {
      keys: ['escape'],
      callback: handleClose,
      description: 'Close',
    },
  ])

  return <div>...</div>
}
```

### Global Shortcuts

```typescript
import { useGlobalShortcuts } from '../hooks/useKeyboardShortcuts'

function App() {
  // Automatically enables global navigation shortcuts
  useGlobalShortcuts()

  return <Router>...</Router>
}
```

### Keyboard Shortcuts Guide

```typescript
import { KeyboardShortcutButton } from '../components/KeyboardShortcutsGuide'

function Layout() {
  return (
    <div>
      <YourContent />
      <KeyboardShortcutButton />
    </div>
  )
}
```

---

## 📊 Analytics Best Practices

### 1. Track User Journey

```typescript
// Track complete user journey
function UserJourney() {
  const { track } = useEventTracking()

  useEffect(() => {
    track('journey_start', { entry_point: 'landing_page' })
  }, [])

  const handleSignup = () => {
    track('journey_milestone', { milestone: 'signup' })
  }

  const handleFirstBooking = () => {
    track('journey_milestone', { milestone: 'first_booking' })
    track('journey_complete')
  }

  return <div>...</div>
}
```

### 2. Track Errors

```typescript
import { trackError } from '../lib/analytics'

try {
  await riskyOperation()
} catch (error) {
  trackError(error, {
    component: 'PaymentForm',
    action: 'process_payment',
  })
}
```

### 3. Track Performance

```typescript
import { trackTiming } from '../lib/analytics'

const startTime = performance.now()

await loadData()

const loadTime = performance.now() - startTime
trackTiming('data_loading', 'openings_list', loadTime)
```

### 4. Segment Users

```typescript
import { setUserProperty } from '../lib/analytics'

// Set user segments
setUserProperty('user_segment', 'power_user')
setUserProperty('subscription_tier', 'premium')
setUserProperty('account_age_days', 30)
```

---

## 🎯 Conversion Optimization

### Track Micro-Conversions

```typescript
function OpeningCard({ opening }) {
  const { track } = useEventTracking()

  const handleView = () => {
    track('opening_viewed', { opening_id: opening.id })
  }

  const handleClick = () => {
    track('opening_clicked', { opening_id: opening.id })
  }

  const handleApply = () => {
    track('application_started', { opening_id: opening.id })
  }

  return (
    <div onMouseEnter={handleView}>
      <h3 onClick={handleClick}>{opening.title}</h3>
      <button onClick={handleApply}>Apply</button>
    </div>
  )
}
```

### Calculate Conversion Rates

```typescript
import { calculateFunnelMetrics } from '../lib/conversionFunnel'

const metrics = calculateFunnelMetrics([
  { step: 'view_page', users: 1000 },
  { step: 'start_signup', users: 500 },
  { step: 'complete_signup', users: 250 },
])

console.log('Overall conversion:', metrics.overallConversionRate) // 25%
```

---

## ♿ Accessibility Best Practices

### 1. Semantic HTML

```typescript
// ✅ Good
<button onClick={handleClick}>Submit</button>

// ❌ Bad
<div onClick={handleClick}>Submit</div>
```

### 2. ARIA Labels

```typescript
<button aria-label="Close dialog" onClick={onClose}>
  <X className="w-5 h-5" />
</button>
```

### 3. Keyboard Navigation

```typescript
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick()
    }
  }}
>
  Click me
</div>
```

### 4. Focus Indicators

```css
/* Always show focus indicators */
button:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: 2px;
}
```

---

## 🧪 Testing Analytics

### Test Events

```typescript
import { trackEvent } from '../lib/analytics'

describe('Analytics', () => {
  it('tracks button click', () => {
    const spy = jest.spyOn(window, 'gtag')

    trackEvent({
      name: 'button_click',
      properties: { button: 'submit' },
    })

    expect(spy).toHaveBeenCalledWith('event', 'button_click', {
      button: 'submit',
    })
  })
})
```

---

## 📚 Resources

- [Google Analytics Docs](https://developers.google.com/analytics)
- [Mixpanel Docs](https://developer.mixpanel.com/)
- [Amplitude Docs](https://www.docs.developers.amplitude.com/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## ✨ Summary

You now have:

1. ✅ **Complete Analytics** - Google Analytics, Mixpanel, Amplitude
2. ✅ **Event Tracking** - User actions, page views, conversions
3. ✅ **Conversion Funnels** - Track user progress through flows
4. ✅ **A/B Testing** - Experiment framework with variant assignment
5. ✅ **Accessibility** - Focus management, keyboard shortcuts, ARIA
6. ✅ **Best Practices** - Comprehensive tracking and optimization

Your app is now **data-driven**, **optimized**, and **accessible**! 🚀
