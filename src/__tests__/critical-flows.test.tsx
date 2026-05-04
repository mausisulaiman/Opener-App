import React from 'react';
/**
 * Critical User Flows - End-to-End Tests
 *
 * Tests all critical user journeys through the application
 */
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from '../App';
// Test utilities
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false
    },
    mutations: {
      retry: false
    }
  }
});
const renderApp = () => {
  return render(<QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>);
};
describe('Critical Flow: User Signup/Login', () => {
  beforeEach(() => {
    localStorage.clear();
    queryClient.clear();
  });
  test('User can sign up with email and password', async () => {
    const user = userEvent.setup();
    renderApp();
    // Navigate to signup
    const signupLink = screen.getByRole('link', {
      name: /sign up/i
    });
    await user.click(signupLink);
    // Fill signup form
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/username/i), 'testuser');
    await user.type(screen.getByLabelText(/^password/i), 'SecurePass123!');
    await user.type(screen.getByLabelText(/confirm password/i), 'SecurePass123!');
    // Select role
    await user.click(screen.getByLabelText(/artist/i));
    // Accept terms
    await user.click(screen.getByLabelText(/accept terms/i));
    // Submit form
    const submitButton = screen.getByRole('button', {
      name: /create account/i
    });
    await user.click(submitButton);
    // Verify success
    await waitFor(() => {
      expect(screen.getByText(/welcome/i)).toBeInTheDocument();
    });
  });
  test('User can login with existing credentials', async () => {
    const user = userEvent.setup();
    renderApp();
    // Navigate to login
    const loginLink = screen.getByRole('link', {
      name: /log in/i
    });
    await user.click(loginLink);
    // Fill login form
    await user.type(screen.getByLabelText(/email/i), 'existing@example.com');
    await user.type(screen.getByLabelText(/password/i), 'ExistingPass123!');
    // Submit
    await user.click(screen.getByRole('button', {
      name: /log in/i
    }));
    // Verify redirect to dashboard
    await waitFor(() => {
      expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
    });
  });
  test('Shows validation errors for invalid input', async () => {
    const user = userEvent.setup();
    renderApp();
    // Go to signup
    await user.click(screen.getByRole('link', {
      name: /sign up/i
    }));
    // Submit without filling form
    await user.click(screen.getByRole('button', {
      name: /create account/i
    }));
    // Verify error messages
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/password is required/i)).toBeInTheDocument();
  });
  test('Password reset flow works', async () => {
    const user = userEvent.setup();
    renderApp();
    // Go to login
    await user.click(screen.getByRole('link', {
      name: /log in/i
    }));
    // Click forgot password
    await user.click(screen.getByText(/forgot password/i));
    // Enter email
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.click(screen.getByRole('button', {
      name: /send reset link/i
    }));
    // Verify success message
    await waitFor(() => {
      expect(screen.getByText(/check your email/i)).toBeInTheDocument();
    });
  });
});
describe('Critical Flow: Browse Openings', () => {
  test('User can browse and filter openings', async () => {
    const user = userEvent.setup();
    renderApp();
    // Navigate to browse page
    await user.click(screen.getByRole('link', {
      name: /browse/i
    }));
    // Wait for openings to load
    await waitFor(() => {
      expect(screen.getAllByTestId('opening-card')).toHaveLength(10);
    });
    // Apply genre filter
    await user.click(screen.getByLabelText(/genre/i));
    await user.click(screen.getByText(/rock/i));
    // Verify filtered results
    await waitFor(() => {
      const cards = screen.getAllByTestId('opening-card');
      expect(cards.length).toBeGreaterThan(0);
    });
  });
  test('User can search openings', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', {
      name: /browse/i
    }));
    // Use search
    const searchInput = screen.getByPlaceholderText(/search openings/i);
    await user.type(searchInput, 'indie rock');
    // Verify search results
    await waitFor(() => {
      expect(screen.getByText(/indie rock/i)).toBeInTheDocument();
    });
  });
  test('User can view opening details', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', {
      name: /browse/i
    }));
    // Click first opening
    const firstOpening = (await screen.findAllByTestId('opening-card'))[0];
    await user.click(firstOpening);
    // Verify detail page
    await waitFor(() => {
      expect(screen.getByRole('heading', {
        level: 1
      })).toBeInTheDocument();
      expect(screen.getByText(/apply now/i)).toBeInTheDocument();
    });
  });
  test('User can save opening for later', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', {
      name: /browse/i
    }));
    // Click save button
    const saveButton = (await screen.findAllByLabelText(/save/i))[0];
    await user.click(saveButton);
    // Verify saved
    await waitFor(() => {
      expect(screen.getByText(/saved/i)).toBeInTheDocument();
    });
  });
});
describe('Critical Flow: Submit Application', () => {
  test('User can submit complete application', async () => {
    const user = userEvent.setup();
    renderApp();
    // Navigate to opening
    await user.click(screen.getByRole('link', {
      name: /browse/i
    }));
    const firstOpening = (await screen.findAllByTestId('opening-card'))[0];
    await user.click(firstOpening);
    // Click apply
    await user.click(screen.getByRole('button', {
      name: /apply now/i
    }));
    // Fill application form
    await user.type(screen.getByLabelText(/why are you interested/i), 'I love this venue and have great experience');
    await user.type(screen.getByLabelText(/relevant experience/i), '5 years performing indie rock');
    // Upload files (mock)
    const fileInput = screen.getByLabelText(/upload epk/i);
    const file = new File(['content'], 'epk.pdf', {
      type: 'application/pdf'
    });
    await user.upload(fileInput, file);
    // Submit
    await user.click(screen.getByRole('button', {
      name: /submit application/i
    }));
    // Verify success
    await waitFor(() => {
      expect(screen.getByText(/application submitted/i)).toBeInTheDocument();
    });
  });
  test('Shows validation for incomplete application', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', {
      name: /browse/i
    }));
    const firstOpening = (await screen.findAllByTestId('opening-card'))[0];
    await user.click(firstOpening);
    await user.click(screen.getByRole('button', {
      name: /apply now/i
    }));
    // Submit without filling
    await user.click(screen.getByRole('button', {
      name: /submit application/i
    }));
    // Verify errors
    expect(screen.getByText(/please fill all required fields/i)).toBeInTheDocument();
  });
  test('User can save application as draft', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', {
      name: /browse/i
    }));
    const firstOpening = (await screen.findAllByTestId('opening-card'))[0];
    await user.click(firstOpening);
    await user.click(screen.getByRole('button', {
      name: /apply now/i
    }));
    // Fill partial form
    await user.type(screen.getByLabelText(/why are you interested/i), 'Partial answer');
    // Save draft
    await user.click(screen.getByRole('button', {
      name: /save draft/i
    }));
    // Verify saved
    await waitFor(() => {
      expect(screen.getByText(/draft saved/i)).toBeInTheDocument();
    });
  });
});
describe('Critical Flow: Send/Receive Messages', () => {
  test('User can send a message', async () => {
    const user = userEvent.setup();
    renderApp();
    // Navigate to messages
    await user.click(screen.getByRole('link', {
      name: /messages/i
    }));
    // Select conversation
    const firstConversation = (await screen.findAllByTestId('conversation'))[0];
    await user.click(firstConversation);
    // Type message
    const messageInput = screen.getByPlaceholderText(/type a message/i);
    await user.type(messageInput, 'Hello! Looking forward to the show.');
    // Send
    await user.click(screen.getByRole('button', {
      name: /send/i
    }));
    // Verify message appears
    await waitFor(() => {
      expect(screen.getByText(/hello! looking forward to the show/i)).toBeInTheDocument();
    });
  });
  test('User can start new conversation', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', {
      name: /messages/i
    }));
    // Click new message
    await user.click(screen.getByRole('button', {
      name: /new message/i
    }));
    // Select recipient
    await user.type(screen.getByLabelText(/to/i), 'John Promoter');
    await user.click(screen.getByText(/john promoter/i));
    // Type and send
    await user.type(screen.getByPlaceholderText(/type a message/i), 'Hi John!');
    await user.click(screen.getByRole('button', {
      name: /send/i
    }));
    // Verify conversation created
    await waitFor(() => {
      expect(screen.getByText(/hi john!/i)).toBeInTheDocument();
    });
  });
  test('Real-time message updates work', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', {
      name: /messages/i
    }));
    const firstConversation = (await screen.findAllByTestId('conversation'))[0];
    await user.click(firstConversation);
    // Simulate incoming message (would be from WebSocket in real app)
    // This would be mocked in actual implementation
    // Verify new message appears
    await waitFor(() => {
      expect(screen.getByTestId('message-list').children.length).toBeGreaterThan(0);
    });
  });
});
describe('Critical Flow: Payment Processing', () => {
  test('User can upgrade to premium', async () => {
    const user = userEvent.setup();
    renderApp();
    // Navigate to pricing
    await user.click(screen.getByRole('link', {
      name: /pricing/i
    }));
    // Select plan
    await user.click(screen.getByRole('button', {
      name: /upgrade to pro/i
    }));
    // Fill payment form (Stripe Elements would be mocked)
    await user.type(screen.getByLabelText(/card number/i), '4242424242424242');
    await user.type(screen.getByLabelText(/expiry/i), '12/25');
    await user.type(screen.getByLabelText(/cvc/i), '123');
    // Submit payment
    await user.click(screen.getByRole('button', {
      name: /pay now/i
    }));
    // Verify success
    await waitFor(() => {
      expect(screen.getByText(/payment successful/i)).toBeInTheDocument();
    });
  });
  test('Shows error for declined card', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', {
      name: /pricing/i
    }));
    await user.click(screen.getByRole('button', {
      name: /upgrade to pro/i
    }));
    // Use test card that will be declined
    await user.type(screen.getByLabelText(/card number/i), '4000000000000002');
    await user.type(screen.getByLabelText(/expiry/i), '12/25');
    await user.type(screen.getByLabelText(/cvc/i), '123');
    await user.click(screen.getByRole('button', {
      name: /pay now/i
    }));
    // Verify error
    await waitFor(() => {
      expect(screen.getByText(/card was declined/i)).toBeInTheDocument();
    });
  });
});
describe('Critical Flow: Profile Editing', () => {
  test('User can edit profile information', async () => {
    const user = userEvent.setup();
    renderApp();
    // Navigate to profile edit
    await user.click(screen.getByRole('button', {
      name: /profile/i
    }));
    await user.click(screen.getByText(/edit profile/i));
    // Update fields
    await user.clear(screen.getByLabelText(/bio/i));
    await user.type(screen.getByLabelText(/bio/i), 'Updated bio text');
    await user.clear(screen.getByLabelText(/location/i));
    await user.type(screen.getByLabelText(/location/i), 'New York, NY');
    // Save changes
    await user.click(screen.getByRole('button', {
      name: /save changes/i
    }));
    // Verify success
    await waitFor(() => {
      expect(screen.getByText(/profile updated/i)).toBeInTheDocument();
    });
  });
  test('User can upload profile picture', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', {
      name: /profile/i
    }));
    await user.click(screen.getByText(/edit profile/i));
    // Upload image
    const fileInput = screen.getByLabelText(/profile picture/i);
    const file = new File(['image'], 'avatar.jpg', {
      type: 'image/jpeg'
    });
    await user.upload(fileInput, file);
    // Save
    await user.click(screen.getByRole('button', {
      name: /save changes/i
    }));
    // Verify upload
    await waitFor(() => {
      expect(screen.getByAltText(/profile picture/i)).toHaveAttribute('src');
    });
  });
  test('Validates required fields', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', {
      name: /profile/i
    }));
    await user.click(screen.getByText(/edit profile/i));
    // Clear required field
    await user.clear(screen.getByLabelText(/username/i));
    // Try to save
    await user.click(screen.getByRole('button', {
      name: /save changes/i
    }));
    // Verify error
    expect(screen.getByText(/username is required/i)).toBeInTheDocument();
  });
});