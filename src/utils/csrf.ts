/**
 * CSRF (Cross-Site Request Forgery) Protection Utilities
 *
 * Implements token-based CSRF protection for all state-changing requests
 */

const CSRF_TOKEN_KEY = 'opener_csrf_token';
const CSRF_HEADER_NAME = 'X-CSRF-Token';

/**
 * Generate a cryptographically secure CSRF token
 */
export function generateCSRFToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Get the current CSRF token from sessionStorage
 * If no token exists, generate a new one
 */
export function getCSRFToken(): string {
  let token = sessionStorage.getItem(CSRF_TOKEN_KEY);
  if (!token) {
    token = generateCSRFToken();
    sessionStorage.setItem(CSRF_TOKEN_KEY, token);
  }
  return token;
}

/**
 * Validate a CSRF token against the stored token
 */
export function validateCSRFToken(token: string): boolean {
  const storedToken = sessionStorage.getItem(CSRF_TOKEN_KEY);
  return storedToken === token && token.length === 64;
}

/**
 * Add CSRF token to request headers
 */
export function addCSRFHeader(headers: HeadersInit = {}): HeadersInit {
  return {
    ...headers,
    [CSRF_HEADER_NAME]: getCSRFToken()
  };
}

/**
 * Refresh CSRF token (call after login or periodically)
 */
export function refreshCSRFToken(): string {
  const token = generateCSRFToken();
  sessionStorage.setItem(CSRF_TOKEN_KEY, token);
  return token;
}

/**
 * Clear CSRF token (call on logout)
 */
export function clearCSRFToken(): void {
  sessionStorage.removeItem(CSRF_TOKEN_KEY);
}

/**
 * Enhanced fetch wrapper with automatic CSRF protection
 */
export async function secureFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const method = options.method?.toUpperCase() || 'GET';

  // Add CSRF token for state-changing requests
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
    options.headers = addCSRFHeader(options.headers);
  }
  try {
    const response = await fetch(url, options);

    // Handle CSRF token mismatch
    if (response.status === 403) {
      const data = await response.json().catch(() => ({}));
      if (data.error === 'CSRF_TOKEN_MISMATCH') {
        // Refresh token and retry once
        refreshCSRFToken();
        options.headers = addCSRFHeader(options.headers);
        return fetch(url, options);
      }
    }
    return response;
  } catch (error) {
    console.error('Secure fetch error:', error);
    throw error;
  }
}

/**
 * CSRF-protected form submission helper
 */
export function addCSRFToForm(formData: FormData): FormData {
  formData.append('csrf_token', getCSRFToken());
  return formData;
}