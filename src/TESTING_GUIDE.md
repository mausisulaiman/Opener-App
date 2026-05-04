
# Comprehensive Testing Guide

## 📚 Overview

Complete guide for writing and running tests in the Opener application.

---

## 🚀 Quick Start

### Installation

```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event vitest jsdom
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test Button.test.tsx

# Run tests matching pattern
npm test -- --grep "Button"
```

---

## 🧪 Test Configuration

### Vitest Config (`vitest.config.ts`)

```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './setupTests.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'setupTests.ts',
        '**/*.test.{ts,tsx}',
        '**/__tests__/**',
      ],
    },
  },
})
```

---

## 📝 Writing Tests

### Component Tests

#### Basic Component Test

```typescript
import { render, screen } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

#### Component with Props

```typescript
describe('OpeningCard', () => {
  const mockOpening = {
    id: '1',
    title: 'Opening for The Midnight',
    venue: 'The Fillmore',
    date: '2024-06-15',
  }

  it('renders opening details', () => {
    render(<OpeningCard opening={mockOpening} />)
    
    expect(screen.getByText('Opening for The Midnight')).toBeInTheDocument()
    expect(screen.getByText('The Fillmore')).toBeInTheDocument()
  })

  it('handles click event', () => {
    const handleClick = jest.fn()
    render(<OpeningCard opening={mockOpening} onClick={handleClick} />)
    
    fireEvent.click(screen.getByText('Opening for The Midnight'))
    expect(handleClick).toHaveBeenCalledWith(mockOpening)
  })
})
```

#### Component with State

```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { Counter } from './Counter'

describe('Counter', () => {
  it('increments count', () => {
    render(<Counter />)
    
    const button = screen.getByText('Increment')
    const count = screen.getByText('Count: 0')
    
    fireEvent.click(button)
    expect(screen.getByText('Count: 1')).toBeInTheDocument()
  })

  it('decrements count', () => {
    render(<Counter initialCount={5} />)
    
    const button = screen.getByText('Decrement')
    fireEvent.click(button)
    
    expect(screen.getByText('Count: 4')).toBeInTheDocument()
  })
})
```

---

### Hook Tests

#### Basic Hook Test

```typescript
import { renderHook, act } from '@testing-library/react'
import { useCounter } from './useCounter'

describe('useCounter', () => {
  it('initializes with default value', () => {
    const { result } = renderHook(() => useCounter())
    expect(result.current.count).toBe(0)
  })

  it('increments count', () => {
    const { result } = renderHook(() => useCounter())
    
    act(() => {
      result.current.increment()
    })
    
    expect(result.current.count).toBe(1)
  })

  it('accepts initial value', () => {
    const { result } = renderHook(() => useCounter(10))
    expect(result.current.count).toBe(10)
  })
})
```

#### Hook with Async Operations

```typescript
import { renderHook, waitFor } from '@testing-library/react'
import { useAPI } from './useAPI'

describe('useAPI', () => {
  it('fetches data successfully', async () => {
    const { result } = renderHook(() => useAPI())
    
    act(() => {
      result.current.fetchData()
    })
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(result.current.data).toBeDefined()
    expect(result.current.error).toBeNull()
  })

  it('handles errors', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('API Error')))
    
    const { result } = renderHook(() => useAPI())
    
    act(() => {
      result.current.fetchData()
    })
    
    await waitFor(() => {
      expect(result.current.error).toBeTruthy()
    })
  })
})
```

---

### Integration Tests

#### Form Submission

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { LoginForm } from './LoginForm'

describe('LoginForm', () => {
  it('submits form with valid data', async () => {
    const handleSubmit = jest.fn()
    render(<LoginForm onSubmit={handleSubmit} />)
    
    // Fill form
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    })
    
    // Submit
    fireEvent.click(screen.getByText('Login'))
    
    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      })
    })
  })

  it('shows validation errors', async () => {
    render(<LoginForm onSubmit={jest.fn()} />)
    
    // Submit without filling
    fireEvent.click(screen.getByText('Login'))
    
    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument()
      expect(screen.getByText('Password is required')).toBeInTheDocument()
    })
  })
})
```

#### Navigation

```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { renderWithProviders } from '../utils/testHelpers'
import { App } from './App'

describe('Navigation', () => {
  it('navigates to browse page', () => {
    renderWithProviders(<App />)
    
    const browseLink = screen.getByText('Browse')
    fireEvent.click(browseLink)
    
    expect(screen.getByText('Browse Openings')).toBeInTheDocument()
  })

  it('navigates to login page', () => {
    renderWithProviders(<App />)
    
    const loginLink = screen.getByText('Login')
    fireEvent.click(loginLink)
    
    expect(screen.getByText('Sign in to your account')).toBeInTheDocument()
  })
})
```

---

## 🎯 Testing Best Practices

### 1. Test Behavior, Not Implementation

```typescript
// ❌ Bad - Testing implementation details
it('sets state to true', () => {
  const { result } = renderHook(() => useToggle())
  act(() => {
    result.current.toggle()
  })
  expect(result.current.isOn).toBe(true)
})

// ✅ Good - Testing behavior
it('shows content when toggled on', () => {
  render(<ToggleComponent />)
  fireEvent.click(screen.getByText('Toggle'))
  expect(screen.getByText('Content')).toBeVisible()
})
```

### 2. Use Semantic Queries

```typescript
// ❌ Bad - Using test IDs
screen.getByTestId('submit-button')

// ✅ Good - Using semantic queries
screen.getByRole('button', { name: 'Submit' })
screen.getByLabelText('Email')
screen.getByText('Welcome')
```

### 3. Test User Interactions

```typescript
import userEvent from '@testing-library/user-event'

it('handles user typing', async () => {
  const user = userEvent.setup()
  render(<SearchInput />)
  
  const input = screen.getByRole('textbox')
  await user.type(input, 'indie rock')
  
  expect(input).toHaveValue('indie rock')
})
```

### 4. Test Accessibility

```typescript
describe('Accessibility', () => {
  it('has proper ARIA labels', () => {
    render(<Button aria-label="Close dialog">×</Button>)
    expect(screen.getByLabelText('Close dialog')).toBeInTheDocument()
  })

  it('supports keyboard navigation', () => {
    render(<Menu />)
    const firstItem = screen.getByText('Item 1')
    
    fireEvent.keyDown(firstItem, { key: 'ArrowDown' })
    expect(screen.getByText('Item 2')).toHaveFocus()
  })
})
```

### 5. Mock External Dependencies

```typescript
// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ data: 'test' }),
  })
)

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  clear: jest.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
})

// Mock timers
jest.useFakeTimers()
act(() => {
  jest.advanceTimersByTime(1000)
})
jest.useRealTimers()
```

---

## 📊 Coverage Goals

### Target Coverage

- **Statements:** 80%+
- **Branches:** 75%+
- **Functions:** 80%+
- **Lines:** 80%+

### Viewing Coverage

```bash
# Generate coverage report
npm test -- --coverage

# Open HTML report
open coverage/index.html
```

### Coverage Configuration

```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    coverage: {
      statements: 80,
      branches: 75,
      functions: 80,
      lines: 80,
      exclude: [
        'node_modules/',
        'setupTests.ts',
        '**/*.test.{ts,tsx}',
        '**/*.stories.{ts,tsx}',
      ],
    },
  },
})
```

---

## 🐛 Debugging Tests

### Debug Output

```typescript
import { screen, debug } from '@testing-library/react'

it('debugs component', () => {
  render(<MyComponent />)
  
  // Print entire DOM
  screen.debug()
  
  // Print specific element
  screen.debug(screen.getByText('Hello'))
})
```

### Pause Test Execution

```typescript
it('pauses for inspection', async () => {
  render(<MyComponent />)
  
  // Pause test
  await screen.findByText('Loading...')
  debugger // Execution pauses here
  
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})
```

### Log Queries

```typescript
import { logRoles } from '@testing-library/react'

it('logs available roles', () => {
  const { container } = render(<MyComponent />)
  logRoles(container)
})
```

---

## 🎭 Testing Patterns

### Testing Error Boundaries

```typescript
describe('ErrorBoundary', () => {
  it('catches errors and shows fallback', () => {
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

  it('resets error state', () => {
    const ThrowError = () => {
      throw new Error('Test error')
    }
    
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    )
    
    fireEvent.click(screen.getByText('Try Again'))
    // Component should re-render
  })
})
```

### Testing Async Components

```typescript
describe('AsyncComponent', () => {
  it('shows loading state', () => {
    render(<AsyncComponent />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('shows data after loading', async () => {
    render(<AsyncComponent />)
    
    await waitFor(() => {
      expect(screen.getByText('Data loaded')).toBeInTheDocument()
    })
  })

  it('shows error state', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('Failed')))
    
    render(<AsyncComponent />)
    
    await waitFor(() => {
      expect(screen.getByText('Error loading data')).toBeInTheDocument()
    })
  })
})
```

### Testing Context Providers

```typescript
import { renderWithProviders } from '../utils/testHelpers'

describe('Component with Context', () => {
  it('uses context value', () => {
    renderWithProviders(<MyComponent />)
    expect(screen.getByText('Context value')).toBeInTheDocument()
  })
})
```

---

## ✅ Test Checklist

### Component Tests
- [ ] Renders correctly
- [ ] Handles props correctly
- [ ] Handles user interactions
- [ ] Shows loading states
- [ ] Shows error states
- [ ] Handles edge cases
- [ ] Accessible (ARIA, keyboard)
- [ ] Responsive (if applicable)

### Hook Tests
- [ ] Returns correct initial state
- [ ] Updates state correctly
- [ ] Handles side effects
- [ ] Cleans up properly
- [ ] Handles errors

### Integration Tests
- [ ] User flows work end-to-end
- [ ] Navigation works
- [ ] Forms submit correctly
- [ ] API calls succeed/fail appropriately

---

## 📚 Resources

- [Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro/)
- [Vitest Docs](https://vitest.dev/)
- [Jest DOM Matchers](https://github.com/testing-library/jest-dom)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

## ✨ Summary

You now have:

1. ✅ **Complete Test Setup** - Vitest, Testing Library, helpers
2. ✅ **Test Examples** - Components, hooks, integration
3. ✅ **Best Practices** - Patterns and anti-patterns
4. ✅ **Debugging Tools** - Debug output, logging, pausing
5. ✅ **Coverage Goals** - Clear targets and reporting

Your tests are now **comprehensive**, **maintainable**, and **reliable**! 🚀
