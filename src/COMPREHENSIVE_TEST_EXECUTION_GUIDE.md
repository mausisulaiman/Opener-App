
# 🧪 Comprehensive Test Execution Guide

## Overview

This guide covers all testing requirements for launch readiness, including automated tests, manual testing, cross-browser testing, mobile testing, and accessibility testing.

---

## 🤖 Automated Tests

### Running Unit Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- critical-flows.test.tsx

# Run tests matching pattern
npm test -- --testNamePattern="User signup"
```

### Expected Output

```
PASS  __tests__/critical-flows.test.tsx
  ✓ User can sign up with email and password (234ms)
  ✓ User can login with existing credentials (156ms)
  ✓ User can browse and filter openings (189ms)
  ✓ User can submit complete application (267ms)
  ✓ User can send a message (145ms)
  ✓ User can upgrade to premium (298ms)
  ✓ User can edit profile information (178ms)

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
Snapshots:   0 total
Time:        3.456s
```

### Coverage Goals

- **Statements:** 80%+
- **Branches:** 75%+
- **Functions:** 80%+
- **Lines:** 80%+

---

## 📋 Manual Testing Checklist

### Critical Flow 1: User Signup/Login

#### Signup Flow
- [ ] Navigate to signup page
- [ ] Fill in email: `test@example.com`
- [ ] Fill in username: `testuser`
- [ ] Fill in password: `SecurePass123!`
- [ ] Confirm password: `SecurePass123!`
- [ ] Select role: Artist
- [ ] Accept terms and conditions
- [ ] Click "Create Account"
- [ ] **Expected:** Redirected to dashboard with welcome message
- [ ] **Expected:** Email verification sent

#### Login Flow
- [ ] Navigate to login page
- [ ] Enter email: `test@example.com`
- [ ] Enter password: `SecurePass123!`
- [ ] Click "Log In"
- [ ] **Expected:** Redirected to dashboard
- [ ] **Expected:** User menu shows username

#### Password Reset
- [ ] Click "Forgot Password"
- [ ] Enter email: `test@example.com`
- [ ] Click "Send Reset Link"
- [ ] **Expected:** Success message displayed
- [ ] Check email for reset link (if email configured)
- [ ] Click reset link
- [ ] Enter new password
- [ ] **Expected:** Password updated, can login with new password

#### Validation Testing
- [ ] Try signup with invalid email
- [ ] **Expected:** "Invalid email format" error
- [ ] Try signup with weak password
- [ ] **Expected:** "Password must be at least 8 characters" error
- [ ] Try signup with mismatched passwords
- [ ] **Expected:** "Passwords do not match" error
- [ ] Try login with wrong password
- [ ] **Expected:** "Invalid credentials" error

---

### Critical Flow 2: Browse Openings

#### Basic Browsing
- [ ] Navigate to /browse
- [ ] **Expected:** List of openings displayed (10 per page)
- [ ] **Expected:** Each opening shows: title, venue, date, genre, compensation
- [ ] Scroll to bottom
- [ ] **Expected:** "Load More" button or pagination
- [ ] Click "Load More"
- [ ] **Expected:** More openings loaded

#### Filtering
- [ ] Click "Genre" filter
- [ ] Select "Rock"
- [ ] **Expected:** Only rock openings displayed
- [ ] Click "Location" filter
- [ ] Enter "New York"
- [ ] **Expected:** Only NY openings displayed
- [ ] Click "Date Range" filter
- [ ] Select "Next 30 days"
- [ ] **Expected:** Only upcoming openings displayed
- [ ] Click "Clear Filters"
- [ ] **Expected:** All openings displayed again

#### Search
- [ ] Enter "indie" in search box
- [ ] **Expected:** Results filtered to indie-related openings
- [ ] Clear search
- [ ] **Expected:** All openings displayed

#### Opening Details
- [ ] Click on an opening card
- [ ] **Expected:** Redirected to opening detail page
- [ ] **Expected:** Full description visible
- [ ] **Expected:** "Apply Now" button visible
- [ ] **Expected:** Venue information displayed
- [ ] **Expected:** Date and time clearly shown

#### Save for Later
- [ ] Click heart/save icon on opening
- [ ] **Expected:** Icon fills in, "Saved" tooltip
- [ ] Navigate to /saved
- [ ] **Expected:** Saved opening appears in list
- [ ] Click heart icon again
- [ ] **Expected:** Removed from saved list

---

### Critical Flow 3: Submit Application

#### Complete Application
- [ ] Navigate to opening detail page
- [ ] Click "Apply Now"
- [ ] **Expected:** Application form displayed
- [ ] Fill "Why are you interested?": `I love this venue and have 5 years experience`
- [ ] Fill "Relevant Experience": `Performed at similar venues, indie rock band`
- [ ] Upload EPK (PDF file)
- [ ] **Expected:** File upload progress shown
- [ ] **Expected:** File name displayed after upload
- [ ] Upload demo audio (MP3 file)
- [ ] **Expected:** Audio player preview appears
- [ ] Review application
- [ ] Click "Submit Application"
- [ ] **Expected:** Success message
- [ ] **Expected:** Redirected to applications page
- [ ] **Expected:** New application appears with "Pending" status

#### Draft Saving
- [ ] Start new application
- [ ] Fill partial information
- [ ] Click "Save Draft"
- [ ] **Expected:** "Draft saved" message
- [ ] Navigate away
- [ ] Return to opening
- [ ] Click "Apply Now"
- [ ] **Expected:** Previously entered information restored

#### Validation
- [ ] Click "Apply Now"
- [ ] Click "Submit" without filling form
- [ ] **Expected:** Error messages for required fields
- [ ] Fill only some fields
- [ ] Click "Submit"
- [ ] **Expected:** Specific errors for missing fields

---

### Critical Flow 4: Send/Receive Messages

#### Send Message
- [ ] Navigate to /messages
- [ ] Click existing conversation
- [ ] Type message: `Hello! Looking forward to working together.`
- [ ] Click "Send" or press Enter
- [ ] **Expected:** Message appears in conversation
- [ ] **Expected:** Timestamp shown
- [ ] **Expected:** "Sent" status indicator

#### New Conversation
- [ ] Click "New Message" button
- [ ] Search for user: `John Promoter`
- [ ] Select user from results
- [ ] Type message: `Hi John, interested in your opening.`
- [ ] Click "Send"
- [ ] **Expected:** New conversation created
- [ ] **Expected:** Appears in conversation list

#### File Attachments
- [ ] In conversation, click attachment icon
- [ ] Upload image file
- [ ] **Expected:** Image preview shown
- [ ] Send message with attachment
- [ ] **Expected:** Image displayed in conversation

#### Real-time Updates
- [ ] Open messages in two browser tabs (simulating two users)
- [ ] Send message from tab 1
- [ ] **Expected:** Message appears in tab 2 without refresh
- [ ] Type in tab 2
- [ ] **Expected:** "Typing..." indicator in tab 1

---

### Critical Flow 5: Payment Processing

#### Upgrade to Premium
- [ ] Navigate to /pricing
- [ ] Click "Upgrade to Pro" ($29/month)
- [ ] **Expected:** Payment modal opens
- [ ] Enter card: `4242 4242 4242 4242` (Stripe test card)
- [ ] Enter expiry: `12/25`
- [ ] Enter CVC: `123`
- [ ] Enter ZIP: `10001`
- [ ] Click "Pay $29"
- [ ] **Expected:** Processing indicator
- [ ] **Expected:** Success message
- [ ] **Expected:** Redirected to dashboard
- [ ] **Expected:** "Pro" badge visible on profile
- [ ] **Expected:** Pro features unlocked

#### Payment Errors
- [ ] Try payment with declined card: `4000 0000 0000 0002`
- [ ] **Expected:** "Card declined" error message
- [ ] Try payment with insufficient funds card: `4000 0000 0000 9995`
- [ ] **Expected:** "Insufficient funds" error
- [ ] Try payment with invalid CVC
- [ ] **Expected:** "Invalid CVC" error

#### Subscription Management
- [ ] Navigate to /settings/billing
- [ ] **Expected:** Current plan displayed
- [ ] **Expected:** Next billing date shown
- [ ] **Expected:** Payment method displayed
- [ ] Click "Update Payment Method"
- [ ] Enter new card details
- [ ] **Expected:** Payment method updated
- [ ] Click "Cancel Subscription"
- [ ] Confirm cancellation
- [ ] **Expected:** Subscription cancelled
- [ ] **Expected:** Access until end of billing period

---

### Critical Flow 6: Profile Editing

#### Basic Information
- [ ] Navigate to /profile/edit
- [ ] Update bio: `Indie rock band from Brooklyn`
- [ ] Update location: `Brooklyn, NY`
- [ ] Update genres: Add "Alternative", "Indie"
- [ ] Click "Save Changes"
- [ ] **Expected:** "Profile updated" success message
- [ ] Navigate to public profile
- [ ] **Expected:** Changes visible

#### Profile Picture
- [ ] Click "Upload Photo"
- [ ] Select image file (JPG, < 5MB)
- [ ] **Expected:** Image preview shown
- [ ] **Expected:** Crop tool appears
- [ ] Adjust crop
- [ ] Click "Save"
- [ ] **Expected:** New profile picture displayed
- [ ] **Expected:** Visible across site (header, cards, etc.)

#### Social Links
- [ ] Add Spotify link: `https://open.spotify.com/artist/...`
- [ ] Add Instagram: `@bandname`
- [ ] Add Website: `https://bandname.com`
- [ ] Click "Save"
- [ ] **Expected:** Links saved
- [ ] Visit public profile
- [ ] **Expected:** Social icons displayed
- [ ] Click social icon
- [ ] **Expected:** Opens in new tab

#### Portfolio/Media
- [ ] Upload demo track (MP3)
- [ ] **Expected:** Audio player appears
- [ ] Upload video link (YouTube)
- [ ] **Expected:** Video embed shown
- [ ] Upload photos (multiple)
- [ ] **Expected:** Photo gallery created
- [ ] Reorder photos (drag & drop)
- [ ] **Expected:** Order saved
- [ ] Delete photo
- [ ] **Expected:** Photo removed

---

## 🌐 Cross-Browser Testing

### Chrome (Latest)

```bash
# Open in Chrome
open -a "Google Chrome" http://localhost:5173
```

**Test Checklist:**
- [ ] All critical flows work
- [ ] No console errors
- [ ] Styling correct
- [ ] Animations smooth
- [ ] Forms submit properly
- [ ] File uploads work
- [ ] PWA install prompt appears

### Firefox (Latest)

```bash
# Open in Firefox
open -a "Firefox" http://localhost:5173
```

**Test Checklist:**
- [ ] All critical flows work
- [ ] No console errors
- [ ] Styling matches Chrome
- [ ] Flexbox/Grid layouts correct
- [ ] Forms work identically
- [ ] File uploads work

### Safari (Latest)

```bash
# Open in Safari
open -a "Safari" http://localhost:5173
```

**Safari-Specific Tests:**
- [ ] All critical flows work
- [ ] Date pickers work (Safari has unique UI)
- [ ] Flexbox gaps work (older Safari issue)
- [ ] Backdrop-filter works
- [ ] Service worker registers
- [ ] Add to Home Screen works

### Edge (Latest)

```bash
# Open in Edge
open -a "Microsoft Edge" http://localhost:5173
```

**Test Checklist:**
- [ ] All critical flows work
- [ ] No console errors
- [ ] Chromium features work
- [ ] PWA features work

### Browser Compatibility Matrix

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Core Flows | ✅ | ✅ | ✅ | ✅ |
| Service Worker | ✅ | ✅ | ✅ | ✅ |
| IndexedDB | ✅ | ✅ | ✅ | ✅ |
| WebSockets | ✅ | ✅ | ✅ | ✅ |
| File Upload | ✅ | ✅ | ✅ | ✅ |
| Geolocation | ✅ | ✅ | ✅ | ✅ |
| Notifications | ✅ | ✅ | ⚠️ | ✅ |

⚠️ = Limited support or requires user action

---

## 📱 Mobile Testing

### iOS Safari Testing

**Using Real Device:**
1. Connect iPhone to Mac
2. Enable Web Inspector on iPhone (Settings > Safari > Advanced)
3. Open Safari on Mac > Develop > [Your iPhone]
4. Navigate to your app

**Test Checklist:**
- [ ] Responsive layout works
- [ ] Touch targets 44x44px minimum
- [ ] No horizontal scroll
- [ ] Forms zoom correctly
- [ ] Keyboard doesn't break layout
- [ ] Pull-to-refresh disabled where needed
- [ ] Add to Home Screen works
- [ ] Splash screen displays
- [ ] Status bar styled correctly
- [ ] Safe area insets respected (notch)

**iOS-Specific Tests:**
- [ ] Tap on input focuses correctly
- [ ] Date picker is native iOS picker
- [ ] File upload opens iOS picker
- [ ] Camera access works
- [ ] Location permission works
- [ ] Notifications permission works

### Android Chrome Testing

**Using Real Device:**
1. Enable USB debugging on Android
2. Connect to computer
3. Open Chrome > chrome://inspect
4. Select your device

**Test Checklist:**
- [ ] Responsive layout works
- [ ] Touch targets adequate
- [ ] Material Design patterns work
- [ ] Back button behavior correct
- [ ] Add to Home Screen works
- [ ] Splash screen displays
- [ ] Status bar themed
- [ ] Navigation bar themed

**Android-Specific Tests:**
- [ ] Share intent works
- [ ] File picker works
- [ ] Camera access works
- [ ] Location works
- [ ] Notifications work
- [ ] Biometric auth works (if implemented)

### Mobile Viewport Testing

Test these viewport sizes:
- [ ] **iPhone SE:** 375x667
- [ ] **iPhone 12/13:** 390x844
- [ ] **iPhone 14 Pro Max:** 430x932
- [ ] **Samsung Galaxy S21:** 360x800
- [ ] **iPad:** 768x1024
- [ ] **iPad Pro:** 1024x1366

### Mobile Performance

- [ ] First load < 3s on 4G
- [ ] Smooth 60fps scrolling
- [ ] No jank during animations
- [ ] Images load progressively
- [ ] Lazy loading works

---

## ♿ Accessibility Testing

### Screen Reader Testing

#### macOS VoiceOver

```bash
# Enable VoiceOver
Cmd + F5
```

**Test Checklist:**
- [ ] Navigate with Tab key
- [ ] All interactive elements focusable
- [ ] Focus order logical
- [ ] All images have alt text
- [ ] Form labels announced
- [ ] Error messages announced
- [ ] Button purposes clear
- [ ] Headings structured properly (h1 > h2 > h3)
- [ ] Landmarks used (nav, main, aside)
- [ ] Skip navigation link works

#### NVDA (Windows)

**Test Checklist:**
- [ ] All content readable
- [ ] Forms navigable
- [ ] Tables have headers
- [ ] Lists announced correctly
- [ ] Dynamic content updates announced

### Keyboard Navigation

**Test All Pages:**
- [ ] Tab through all interactive elements
- [ ] Shift+Tab goes backward
- [ ] Enter activates buttons/links
- [ ] Space activates buttons
- [ ] Escape closes modals
- [ ] Arrow keys work in dropdowns
- [ ] Focus visible at all times
- [ ] No keyboard traps

**Keyboard Shortcuts:**
- [ ] `?` opens shortcuts guide
- [ ] `g h` goes to home
- [ ] `g b` goes to browse
- [ ] `g m` goes to messages
- [ ] `/` focuses search
- [ ] `Cmd/Ctrl + K` opens command palette

### Color Contrast

**Tools:**
- Chrome DevTools > Lighthouse > Accessibility
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

**Requirements:**
- [ ] Normal text: 4.5:1 minimum
- [ ] Large text (18pt+): 3:1 minimum
- [ ] UI components: 3:1 minimum
- [ ] Focus indicators: 3:1 minimum

### ARIA Labels

**Check These Elements:**
- [ ] Icon-only buttons have aria-label
- [ ] Form inputs have labels
- [ ] Required fields marked
- [ ] Error messages associated with inputs
- [ ] Loading states announced
- [ ] Modal dialogs have aria-modal
- [ ] Expandable sections have aria-expanded

### Automated Accessibility Testing

```bash
# Install axe DevTools extension
# Run Lighthouse audit
lighthouse http://localhost:5173 --only-categories=accessibility --view

# Or use axe-core in tests
npm install --save-dev @axe-core/react
```

**Target Score:** 95+ on Lighthouse Accessibility

---

## 📊 Test Results Template

### Test Execution Report

**Date:** [Date]  
**Tester:** [Name]  
**Environment:** [Production/Staging]  
**Browser:** [Chrome 120, etc.]

#### Critical Flows Results

| Flow | Status | Issues | Notes |
|------|--------|--------|-------|
| Signup/Login | ✅ Pass | None | All validation working |
| Browse Openings | ✅ Pass | None | Filters work correctly |
| Submit Application | ⚠️ Partial | Minor | Draft save delay |
| Messages | ✅ Pass | None | Real-time working |
| Payments | ✅ Pass | None | Stripe integration good |
| Profile Edit | ✅ Pass | None | Image upload smooth |

#### Browser Compatibility

| Browser | Version | Status | Issues |
|---------|---------|--------|--------|
| Chrome | 120 | ✅ Pass | None |
| Firefox | 121 | ✅ Pass | None |
| Safari | 17 | ✅ Pass | None |
| Edge | 120 | ✅ Pass | None |

#### Mobile Testing

| Device | OS | Status | Issues |
|--------|-----|--------|--------|
| iPhone 14 | iOS 17 | ✅ Pass | None |
| Galaxy S21 | Android 13 | ✅ Pass | None |
| iPad Pro | iOS 17 | ✅ Pass | None |

#### Accessibility

| Test | Status | Score | Issues |
|------|--------|-------|--------|
| Screen Reader | ✅ Pass | - | None |
| Keyboard Nav | ✅ Pass | - | None |
| Color Contrast | ✅ Pass | - | None |
| Lighthouse | ✅ Pass | 96 | Minor ARIA |

#### Overall Assessment

**Ready for Launch:** ✅ Yes / ❌ No

**Blockers:** None

**Recommendations:** 
- Fix draft save delay
- Add more ARIA labels

---

## 🚀 Quick Test Commands

```bash
# Run all automated tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test suite
npm test -- critical-flows

# Run in watch mode
npm test -- --watch

# Run Lighthouse audit
lighthouse http://localhost:5173 --view

# Check accessibility
npm run test:a11y

# Visual regression testing (if configured)
npm run test:visual

# E2E tests (if configured)
npm run test:e2e
```

---

## ✅ Launch Readiness Criteria

Your app is ready to launch when:

- [ ] All automated tests passing
- [ ] All critical flows tested manually
- [ ] Works in Chrome, Firefox, Safari, Edge
- [ ] Works on iOS and Android
- [ ] Lighthouse score 90+ all categories
- [ ] Accessibility score 95+
- [ ] No critical bugs
- [ ] Performance acceptable (< 3s load)
- [ ] All features work offline (PWA)

---

**Once all tests pass, you're ready to deploy! 🎉**

Refer to **DEPLOYMENT_GUIDE.md** for deployment instructions.
