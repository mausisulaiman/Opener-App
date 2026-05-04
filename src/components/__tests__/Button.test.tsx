import React, { Component } from 'react';
/**
 * Button Component Tests
 *
 * Example test suite demonstrating best practices
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../ui/Button';
import { Download } from 'lucide-react';
describe('Button', () => {
  describe('Rendering', () => {
    it('renders with text', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByText('Click me')).toBeInTheDocument();
    });
    it('renders with icon', () => {
      render(<Button>
          <Download className="w-4 h-4" />
          Download
        </Button>);
      expect(screen.getByText('Download')).toBeInTheDocument();
    });
    it('applies custom className', () => {
      render(<Button className="custom-class">Button</Button>);
      const button = screen.getByText('Button');
      expect(button).toHaveClass('custom-class');
    });
  });
  describe('Variants', () => {
    it('renders primary variant', () => {
      render(<Button variant="primary">Primary</Button>);
      const button = screen.getByText('Primary');
      expect(button).toHaveClass('bg-indigo-600');
    });
    it('renders secondary variant', () => {
      render(<Button variant="secondary">Secondary</Button>);
      const button = screen.getByText('Secondary');
      expect(button).toHaveClass('bg-gray-200');
    });
    it('renders outline variant', () => {
      render(<Button variant="outline">Outline</Button>);
      const button = screen.getByText('Outline');
      expect(button).toHaveClass('border-2');
    });
  });
  describe('Sizes', () => {
    it('renders small size', () => {
      render(<Button size="sm">Small</Button>);
      const button = screen.getByText('Small');
      expect(button).toHaveClass('text-sm');
    });
    it('renders medium size', () => {
      render(<Button size="md">Medium</Button>);
      const button = screen.getByText('Medium');
      expect(button).toHaveClass('text-base');
    });
    it('renders large size', () => {
      render(<Button size="lg">Large</Button>);
      const button = screen.getByText('Large');
      expect(button).toHaveClass('text-lg');
    });
  });
  describe('States', () => {
    it('handles disabled state', () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByText('Disabled');
      expect(button).toBeDisabled();
      expect(button).toHaveClass('opacity-50');
    });
    it('renders full width', () => {
      render(<Button fullWidth>Full Width</Button>);
      const button = screen.getByText('Full Width');
      expect(button).toHaveClass('w-full');
    });
  });
  describe('Interactions', () => {
    it('calls onClick when clicked', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      const button = screen.getByText('Click me');
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
    it('does not call onClick when disabled', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick} disabled>
          Click me
        </Button>);
      const button = screen.getByText('Click me');
      fireEvent.click(button);
      expect(handleClick).not.toHaveBeenCalled();
    });
    it('supports keyboard interaction', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Press Enter</Button>);
      const button = screen.getByText('Press Enter');
      fireEvent.keyDown(button, {
        key: 'Enter',
        code: 'Enter'
      });
      expect(handleClick).toHaveBeenCalled();
    });
  });
  describe('Accessibility', () => {
    it('has button role', () => {
      render(<Button>Accessible</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });
    it('supports aria-label', () => {
      render(<Button aria-label="Close dialog">×</Button>);
      const button = screen.getByLabelText('Close dialog');
      expect(button).toBeInTheDocument();
    });
    it('indicates disabled state to screen readers', () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByText('Disabled');
      expect(button).toHaveAttribute('disabled');
    });
  });
});