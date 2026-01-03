import React from 'react';
import type { Preview } from '@storybook/react';
import { withThemeByClassName } from '@storybook/addon-themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import '../index.css';
// Create a client for Storybook
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: Infinity
    }
  }
});
const preview: Preview = {
  parameters: {
    actions: {
      argTypesRegex: '^on[A-Z].*'
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/
      }
    },
    backgrounds: {
      default: 'light',
      values: [{
        name: 'light',
        value: '#ffffff'
      }, {
        name: 'dark',
        value: '#1a1a1a'
      }, {
        name: 'gray',
        value: '#f5f5f5'
      }]
    },
    layout: 'centered'
  },
  decorators: [withThemeByClassName({
    themes: {
      light: 'light',
      dark: 'dark'
    },
    defaultTheme: 'light'
  }), Story => <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <div className="p-4">
            <Story />
          </div>
        </BrowserRouter>
      </QueryClientProvider>]
};
export default preview;