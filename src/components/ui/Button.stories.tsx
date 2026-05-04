import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';
import { Download, ArrowRight, Loader2, Heart, Share2 } from 'lucide-react';
const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component with multiple variants, sizes, and states. Supports icons and full-width layouts.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'white'],
      description: 'Visual style variant',
      table: {
        defaultValue: {
          summary: 'primary'
        }
      }
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
      table: {
        defaultValue: {
          summary: 'md'
        }
      }
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state'
    },
    fullWidth: {
      control: 'boolean',
      description: 'Full width button'
    },
    onClick: {
      action: 'clicked',
      description: 'Click handler'
    }
  }
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
// Primary button
export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary'
  }
};
// Secondary button
export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary'
  }
};
// Outline button
export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline'
  }
};
// Ghost button
export const Ghost: Story = {
  args: {
    children: 'Ghost Button',
    variant: 'ghost'
  }
};
// With icon
export const WithIcon: Story = {
  args: {
    children: <>
        Download
        <Download className="ml-2 w-4 h-4" />
      </>,
    variant: 'primary'
  }
};
// Icon only
export const IconOnly: Story = {
  args: {
    children: <Heart className="w-5 h-5" />,
    variant: 'ghost',
    'aria-label': 'Like'
  }
};
// Loading state
export const Loading: Story = {
  args: {
    children: <>
        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
        Loading...
      </>,
    disabled: true
  }
};
// Disabled
export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    disabled: true
  }
};
// Full width
export const FullWidth: Story = {
  args: {
    children: 'Full Width Button',
    fullWidth: true
  },
  parameters: {
    layout: 'padded'
  }
};
// Sizes
export const Sizes: Story = {
  render: () => <div className="flex gap-4 items-center">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
};
// All variants
export const AllVariants: Story = {
  render: () => <div className="flex flex-col gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="white">White</Button>
    </div>
};
// Button group
export const ButtonGroup: Story = {
  render: () => <div className="flex gap-2">
      <Button variant="outline">
        <Heart className="w-4 h-4" />
      </Button>
      <Button variant="outline">
        <Share2 className="w-4 h-4" />
      </Button>
      <Button variant="primary">
        Apply Now
        <ArrowRight className="ml-2 w-4 h-4" />
      </Button>
    </div>
};
// Interactive example
export const Interactive: Story = {
  args: {
    children: 'Click me!',
    variant: 'primary'
  },
  play: async ({
    canvasElement
  }) => {
    // Interaction tests can be added here
  }
};