
# Storybook Component Library Guide

## 📚 Overview

Storybook is an interactive component development environment that allows you to browse, develop, and test UI components in isolation.

## 🚀 Quick Start

### Installation

```bash
# Install Storybook
npx storybook@latest init

# Install addons
npm install --save-dev @storybook/addon-essentials @storybook/addon-interactions @storybook/addon-a11y @storybook/addon-themes
```

### Configuration

Create `.storybook/main.ts`:

```typescript
import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../components/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
}

export default config
```

Create `.storybook/preview.tsx`:

```typescript
import type { Preview } from '@storybook/react'
import { withThemeByClassName } from '@storybook/addon-themes'
import '../index.css'

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
    }),
  ],
}

export default preview
```

---

## 📖 Component Story Examples

### Button Component Story

Create `components/ui/Button.stories.tsx`:

```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'
import { Download, ArrowRight, Loader2 } from 'lucide-react'

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component with multiple variants and sizes.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'white'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Full width button',
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

// Primary button
export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
  },
}

// Secondary button
export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
  },
}

// Outline button
export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
  },
}

// With icon
export const WithIcon: Story = {
  args: {
    children: (
      <>
        Download
        <Download className="ml-2 w-4 h-4" />
      </>
    ),
    variant: 'primary',
  },
}

// Loading state
export const Loading: Story = {
  args: {
    children: (
      <>
        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
        Loading...
      </>
    ),
    disabled: true,
  },
}

// Sizes
export const Sizes: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}

// All variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="white">White</Button>
    </div>
  ),
}
```

### Card Component Story

Create `components/ui/Card.stories.tsx`:

```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { Card } from './Card'
import { Music, Users, Star } from 'lucide-react'

const meta = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">Card Title</h3>
        <p className="text-gray-600 dark:text-gray-400">
          This is a card component with some content inside.
        </p>
      </div>
    ),
  },
}

export const WithIcon: Story = {
  args: {
    children: (
      <div className="p-6">
        <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mb-4">
          <Music className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h3 className="text-xl font-bold mb-2">Find Your Stage</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Browse curated opening slots for touring acts.
        </p>
      </div>
    ),
  },
}

export const Interactive: Story = {
  args: {
    className: 'cursor-pointer hover:shadow-lg transition-shadow',
    children: (
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">Interactive Card</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Click me to see the hover effect!
        </p>
      </div>
    ),
  },
}
```

### Input Component Story

Create `components/ui/Input.stories.tsx`:

```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'
import { Mail, Lock, Search } from 'lucide-react'

const meta = {
  title: 'UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
    },
    disabled: {
      control: 'boolean',
    },
    error: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'you@example.com',
  },
}

export const WithError: Story = {
  args: {
    label: 'Password',
    type: 'password',
    error: 'Password must be at least 8 characters',
    value: 'short',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'Cannot edit',
    disabled: true,
    value: 'Disabled value',
  },
}

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input label="Text" type="text" placeholder="Enter text" />
      <Input label="Email" type="email" placeholder="you@example.com" />
      <Input label="Password" type="password" placeholder="••••••••" />
      <Input label="Number" type="number" placeholder="123" />
      <Input label="Tel" type="tel" placeholder="+1 (555) 000-0000" />
      <Input label="URL" type="url" placeholder="https://example.com" />
    </div>
  ),
}
```

---

## 🎨 Advanced Stories

### Complex Component with Interactions

```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { expect } from '@storybook/jest'
import { within, userEvent } from '@storybook/testing-library'
import { TwoFactorVerify } from './TwoFactorAuth'

const meta = {
  title: 'Security/TwoFactorVerify',
  component: TwoFactorVerify,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof TwoFactorVerify>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onVerify: async (code) => {
      console.log('Verifying code:', code)
      return code === '123456'
    },
    onUseBackupCode: () => console.log('Use backup code'),
    onCancel: () => console.log('Cancel'),
  },
}

export const WithInteraction: Story = {
  args: {
    onVerify: async (code) => code === '123456',
    onUseBackupCode: () => {},
    onCancel: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    
    // Find all input fields
    const inputs = canvas.getAllByRole('textbox')
    
    // Type code
    await userEvent.type(inputs[0], '1')
    await userEvent.type(inputs[1], '2')
    await userEvent.type(inputs[2], '3')
    await userEvent.type(inputs[3], '4')
    await userEvent.type(inputs[4], '5')
    await userEvent.type(inputs[5], '6')
    
    // Verify button appears
    const verifyButton = canvas.getByText('Verify')
    await expect(verifyButton).toBeInTheDocument()
  },
}
```

---

## 📝 Documentation Best Practices

### Component Documentation Template

```typescript
/**
 * Button component for user interactions
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="lg">
 *   Click Me
 * </Button>
 * ```
 */
export const Button = ({ variant, size, children, ...props }: ButtonProps) => {
  // Component implementation
}
```

### Story Documentation

```typescript
export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
  },
  parameters: {
    docs: {
      description: {
        story: 'The primary button is used for main actions like "Submit" or "Save".',
      },
    },
  },
}
```

---

## 🧪 Testing with Storybook

### Interaction Tests

```typescript
export const FormSubmission: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    
    // Fill form
    await userEvent.type(canvas.getByLabelText('Email'), 'test@example.com')
    await userEvent.type(canvas.getByLabelText('Password'), 'password123')
    
    // Submit
    await userEvent.click(canvas.getByRole('button', { name: /submit/i }))
    
    // Assert
    await expect(canvas.getByText('Success!')).toBeInTheDocument()
  },
}
```

### Accessibility Tests

```typescript
export const AccessibilityTest: Story = {
  parameters: {
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
}
```

---

## 🚀 Running Storybook

```bash
# Start Storybook dev server
npm run storybook

# Build static Storybook
npm run build-storybook

# Deploy to Chromatic (optional)
npx chromatic --project-token=<your-token>
```

---

## 📦 Organizing Stories

### Folder Structure

```
components/
├── ui/
│   ├── Button.tsx
│   ├── Button.stories.tsx
│   ├── Input.tsx
│   ├── Input.stories.tsx
│   └── Card.tsx
│       └── Card.stories.tsx
├── TwoFactorAuth.tsx
├── TwoFactorAuth.stories.tsx
└── DataExport.tsx
    └── DataExport.stories.tsx
```

### Story Naming Convention

```typescript
// ✅ Good
title: 'UI/Button'
title: 'Forms/Input'
title: 'Security/TwoFactorAuth'

// ❌ Bad
title: 'Button'
title: 'Components/Button'
```

---

## 🎯 Component Coverage Checklist

- [ ] Button (all variants and sizes)
- [ ] Input (all types and states)
- [ ] Card (default and interactive)
- [ ] Badge (all variants)
- [ ] Select (with options)
- [ ] Modal/Dialog components
- [ ] Form components
- [ ] Navigation components
- [ ] Data display components
- [ ] Feedback components (alerts, toasts)

---

## 💡 Tips & Tricks

### 1. Use Controls for Interactive Props

```typescript
argTypes: {
  variant: {
    control: 'select',
    options: ['primary', 'secondary', 'outline'],
  },
  size: {
    control: 'radio',
    options: ['sm', 'md', 'lg'],
  },
  disabled: {
    control: 'boolean',
  },
}
```

### 2. Create Composite Stories

```typescript
export const AllStates: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button disabled>Disabled</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}
```

### 3. Use Decorators for Context

```typescript
export const WithTheme: Story = {
  decorators: [
    (Story) => (
      <div className="dark bg-gray-900 p-8">
        <Story />
      </div>
    ),
  ],
}
```

### 4. Document Edge Cases

```typescript
export const LongText: Story = {
  args: {
    children: 'This is a very long button text that might wrap or truncate depending on the container width',
  },
}

export const EmptyState: Story = {
  args: {
    children: null,
  },
}
```

---

## 📚 Resources

- [Storybook Documentation](https://storybook.js.org/docs/react/get-started/introduction)
- [Storybook Addons](https://storybook.js.org/addons)
- [Component Story Format (CSF)](https://storybook.js.org/docs/react/api/csf)
- [Interaction Testing](https://storybook.js.org/docs/react/writing-tests/interaction-testing)

---

## ✨ Summary

Storybook provides:
- 📖 **Interactive Documentation** - Browse and test components
- 🎨 **Visual Testing** - See all component states
- ♿ **Accessibility Testing** - Built-in a11y checks
- 🧪 **Interaction Testing** - Test user flows
- 📱 **Responsive Testing** - Test across viewports
- 🎯 **Isolated Development** - Build components in isolation

Your component library is now **documented**, **testable**, and **maintainable**! 🚀
