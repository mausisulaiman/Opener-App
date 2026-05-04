
# Developer Onboarding Guide

Welcome to the Opener development team! This guide will help you get up and running quickly.

## 🎯 Day 1: Setup & Orientation

### Prerequisites

- Node.js 18+ and npm/yarn
- Git
- VS Code (recommended) or your preferred editor
- Basic knowledge of React, TypeScript, and Tailwind CSS

### Initial Setup

```bash
# 1. Clone the repository
git clone https://github.com/opener/opener-app.git
cd opener-app

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your local configuration

# 4. Start development server
npm run dev

# 5. Open browser
# Navigate to http://localhost:5173
```

### Project Structure Overview

```
opener-app/
├── components/          # React components
│   ├── ui/             # Base UI components (Button, Input, Card)
│   ├── *.tsx           # Feature components
│   └── *.stories.tsx   # Storybook stories
├── pages/              # Page components (routes)
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── data/               # Mock data and constants
├── public/             # Static assets
└── docs/               # Documentation
```

---

## 📚 Day 2: Understanding the Codebase

### Key Technologies

**Frontend:**
- React 18 with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for routing
- Lucide React for icons

**State Management:**
- React Context for global state
- Custom hooks for feature logic

**Build Tools:**
- Vite for fast development
- ESLint for code quality
- Prettier for formatting

### Architecture Patterns

#### 1. Component Structure

```typescript
// Good component structure
import React from 'react'
import { Icon } from 'lucide-react'

interface MyComponentProps {
  title: string
  onAction: () => void
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  return (
    <div className="p-4">
      <h2>{title}</h2>
      <button onClick={onAction}>Action</button>
    </div>
  )
}
```

#### 2. Custom Hooks Pattern

```typescript
// hooks/useFeature.tsx
export function useFeature() {
  const [state, setState] = useState()
  
  const doSomething = useCallback(() => {
    // Logic here
  }, [])
  
  return {
    state,
    doSomething
  }
}

// Usage in component
function MyComponent() {
  const { state, doSomething } = useFeature()
  // ...
}
```

#### 3. Page Structure

```typescript
// pages/MyPage.tsx
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { SEO } from '../components/SEO'

export function MyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <SEO title="My Page - Opener" description="..." />
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Page content */}
      </main>
      
      <Footer />
    </div>
  )
}
```

---

## 🎨 Day 3: Styling Guidelines

### Tailwind CSS Best Practices

```tsx
// ✅ Good: Semantic, readable classes
<div className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
    Title
  </h2>
</div>

// ❌ Bad: Too many classes, hard to read
<div className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
  {/* Extract to component */}
</div>
```

### Dark Mode Support

Always include dark mode variants:

```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  Content
</div>
```

### Responsive Design

Mobile-first approach:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Responsive grid */}
</div>
```

---

## 🔧 Day 4: Development Workflow

### Git Workflow

```bash
# 1. Create feature branch
git checkout -b feature/my-feature

# 2. Make changes and commit
git add .
git commit -m "feat: add new feature"

# 3. Push to remote
git push origin feature/my-feature

# 4. Create pull request on GitHub
```

### Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new component
fix: resolve bug in authentication
docs: update API documentation
style: format code with prettier
refactor: simplify component logic
test: add unit tests for hook
chore: update dependencies
```

### Code Review Checklist

Before submitting PR:
- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] No console errors or warnings
- [ ] Dark mode works correctly
- [ ] Responsive on mobile/tablet/desktop
- [ ] Accessibility considerations met
- [ ] Documentation updated if needed

---

## 🧪 Day 5: Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Writing Tests

```typescript
import { render, screen, fireEvent } from '@testing-library/react'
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
  
  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>)
    expect(screen.getByText('Click me')).toBeDisabled()
  })
})
```

---

## 🎯 Week 2: Feature Development

### Creating a New Feature

#### 1. Plan the Feature

- Review requirements
- Design component structure
- Identify needed hooks/utilities
- Plan data flow

#### 2. Create Components

```bash
# Create component file
touch components/MyFeature.tsx

# Create story file
touch components/MyFeature.stories.tsx

# Create test file
touch components/MyFeature.test.tsx
```

#### 3. Implement Component

```typescript
// components/MyFeature.tsx
import React, { useState } from 'react'
import { Button } from './ui/Button'
import { Card } from './ui/Card'

interface MyFeatureProps {
  title: string
  onSave: (data: any) => void
}

export function MyFeature({ title, onSave }: MyFeatureProps) {
  const [data, setData] = useState({})
  
  const handleSubmit = () => {
    onSave(data)
  }
  
  return (
    <Card>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      {/* Feature content */}
      <Button onClick={handleSubmit}>Save</Button>
    </Card>
  )
}
```

#### 4. Add Storybook Story

```typescript
// components/MyFeature.stories.tsx
import type { Meta, StoryObj } from '@storybook/react'
import { MyFeature } from './MyFeature'

const meta: Meta<typeof MyFeature> = {
  title: 'Features/MyFeature',
  component: MyFeature,
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'My Feature',
    onSave: (data) => console.log('Saved:', data),
  },
}
```

#### 5. Write Tests

```typescript
// components/MyFeature.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { MyFeature } from './MyFeature'

describe('MyFeature', () => {
  it('renders title', () => {
    render(<MyFeature title="Test" onSave={() => {}} />)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })
  
  it('calls onSave when save button clicked', () => {
    const handleSave = jest.fn()
    render(<MyFeature title="Test" onSave={handleSave} />)
    
    fireEvent.click(screen.getByText('Save'))
    expect(handleSave).toHaveBeenCalled()
  })
})
```

---

## 🔍 Common Tasks

### Adding a New Page

1. Create page component in `pages/`
2. Add route in `App.tsx`
3. Add SEO metadata
4. Add to navigation if needed

```typescript
// pages/NewPage.tsx
import { SEO } from '../components/SEO'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'

export function NewPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <SEO title="New Page - Opener" description="..." />
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-12">
        <h1>New Page</h1>
      </main>
      <Footer />
    </div>
  )
}

// App.tsx
import { NewPage } from './pages/NewPage'

// Add route
<Route path="/new-page" element={<NewPage />} />
```

### Adding a Translation

1. Add keys to `utils/translations.ts`
2. Use in component with `useLanguage` hook

```typescript
// utils/translations.ts
export const translations = {
  en: {
    myFeature: {
      title: 'My Feature',
      description: 'Feature description',
      action: 'Take Action'
    }
  },
  es: {
    myFeature: {
      title: 'Mi Función',
      description: 'Descripción de la función',
      action: 'Tomar Acción'
    }
  }
}

// Component usage
import { useLanguage } from '../hooks/useLanguage'

function MyComponent() {
  const { t } = useLanguage()
  
  return (
    <div>
      <h1>{t.myFeature.title}</h1>
      <p>{t.myFeature.description}</p>
      <button>{t.myFeature.action}</button>
    </div>
  )
}
```

### Adding an API Endpoint

1. Create utility function in `hooks/useAPI.tsx`
2. Use in component

```typescript
// hooks/useAPI.tsx
export function useAPI() {
  const createOpening = async (data: OpeningData) => {
    const response = await secureFetch('/api/openings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    return response.json()
  }
  
  return { createOpening }
}

// Component usage
function MyComponent() {
  const { createOpening } = useAPI()
  
  const handleSubmit = async (data) => {
    try {
      await createOpening(data)
      alert('Success!')
    } catch (error) {
      alert('Error!')
    }
  }
  
  return <form onSubmit={handleSubmit}>...</form>
}
```

---

## 🐛 Debugging Tips

### React DevTools

Install React DevTools browser extension for debugging:
- Inspect component props and state
- View component hierarchy
- Profile performance

### Console Debugging

```typescript
// Add strategic console logs
console.log('Component rendered with props:', props)
console.log('State updated:', state)

// Use debugger statement
function MyComponent() {
  debugger // Execution will pause here
  return <div>...</div>
}
```

### Network Debugging

Use browser DevTools Network tab:
- Monitor API requests
- Check request/response headers
- Inspect payload data

---

## 📖 Resources

### Internal Documentation

- [Storybook Setup Guide](./STORYBOOK_SETUP_GUIDE.md)
- [API Documentation](./API_DOCUMENTATION_GUIDE.md)
- [Security Features Guide](./SECURITY_FEATURES_GUIDE.md)
- [Translation Guide](./TRANSLATION_AND_SEO_GUIDE.md)

### External Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)

### Team Communication

- Slack: #engineering channel
- Daily standup: 10am PST
- Code reviews: GitHub pull requests
- Questions: Ask in #help channel

---

## ✅ Onboarding Checklist

### Week 1
- [ ] Set up development environment
- [ ] Run project locally
- [ ] Review codebase structure
- [ ] Read key documentation
- [ ] Complete first small task

### Week 2
- [ ] Implement first feature
- [ ] Write tests for feature
- [ ] Submit first pull request
- [ ] Participate in code review
- [ ] Deploy to staging

### Week 3
- [ ] Lead feature development
- [ ] Review others' code
- [ ] Contribute to documentation
- [ ] Help onboard next developer

---

## 🎯 Development Principles

### Code Quality

1. **Write Clean Code**
   - Self-documenting variable names
   - Small, focused functions
   - Consistent formatting

2. **Test Your Code**
   - Unit tests for logic
   - Integration tests for flows
   - Manual testing in browser

3. **Document Your Work**
   - JSDoc comments for complex functions
   - README updates for new features
   - Storybook stories for components

### Performance

1. **Optimize Rendering**
   - Use React.memo for expensive components
   - Implement proper key props in lists
   - Lazy load heavy components

2. **Minimize Bundle Size**
   - Tree-shake unused code
   - Lazy load routes
   - Optimize images

3. **Monitor Performance**
   - Use React DevTools Profiler
   - Check Lighthouse scores
   - Monitor bundle size

### Accessibility

1. **Semantic HTML**
   - Use proper heading hierarchy
   - Include alt text for images
   - Use button elements for actions

2. **Keyboard Navigation**
   - Ensure all interactive elements are focusable
   - Implement logical tab order
   - Add keyboard shortcuts where appropriate

3. **Screen Reader Support**
   - Use ARIA labels
   - Provide text alternatives
   - Test with screen readers

---

## 🚀 Next Steps

Now that you're onboarded:

1. **Pick Your First Task**
   - Check GitHub issues labeled "good first issue"
   - Ask your mentor for recommendations
   - Start with something small

2. **Join Team Meetings**
   - Daily standups
   - Weekly planning
   - Monthly retrospectives

3. **Contribute to Culture**
   - Share knowledge in team meetings
   - Help other developers
   - Suggest improvements

---

## 💡 Tips for Success

1. **Ask Questions** - No question is too small
2. **Read Code** - Learn by reading existing code
3. **Experiment** - Try things in a branch
4. **Document** - Write down what you learn
5. **Collaborate** - Pair program with teammates
6. **Stay Curious** - Keep learning new things

---

## ✨ Welcome to the Team!

You're now ready to start contributing to Opener. Remember:
- Take your time to learn
- Ask for help when needed
- Share your ideas
- Have fun building great software!

Happy coding! 🎉
