# Authentication Implementation Guide

## Overview

This project now includes a complete authentication system with:

- React Query for API management
- Sign In and Sign Up forms
- Auth context for state management
- Internationalization support (EN/UK)
- Modern UI with Tailwind CSS

## Setup

### 1. Environment Configuration

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Replace `http://localhost:3001` with your actual backend API URL.

### 2. API Endpoints

The authentication system expects the following endpoints from your backend:

#### POST `/api/auth/register`

Register a new user

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "Password123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**

```json
{
  "accessToken": "jwt-token-here",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "avatar": null,
    "provider": "local",
    "isEmailVerified": false
  }
}
```

#### POST `/api/auth/login`

Login existing user

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Response:** Same as register

#### POST `/api/auth/logout`

Logout current user

**Headers:**

```
Authorization: Bearer {accessToken}
```

#### GET `/api/auth/me`

Get current user information

**Headers:**

```
Authorization: Bearer {accessToken}
```

**Response:**

```json
{
  "id": "user-id",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "avatar": null,
  "provider": "local",
  "isEmailVerified": false
}
```

## File Structure

```
├── types/auth/                  # Authentication types
│   ├── user.ts                  # User, LoginDto, RegisterDto, AuthResponse
│   └── index.ts
├── lib/
│   ├── api/                     # API service layer
│   │   ├── config.ts            # API configuration & fetch wrapper
│   │   ├── auth.ts              # Auth API functions
│   │   └── index.ts
│   └── providers/
│       └── QueryProvider.tsx    # React Query provider
├── hooks/
│   ├── useAuth.ts               # React Query auth hooks
│   └── index.ts
├── contexts/
│   └── AuthContext.tsx          # Auth context & provider
├── components/auth/
│   ├── SignInForm.tsx           # Sign in form component
│   ├── SignUpForm.tsx           # Sign up form component
│   └── index.ts
├── app/[locale]/
│   ├── auth/
│   │   └── page.tsx             # Auth page with tabs
│   └── layout.tsx               # Root layout with providers
└── messages/                    # Translations
    ├── en.json                  # English translations
    └── uk.json                  # Ukrainian translations
```

## Usage

### Accessing the Auth Page

Navigate to `/auth` or `/en/auth` or `/uk/auth` to access the authentication page.

The page includes:

- Tab-based interface for Sign In / Sign Up
- Form validation
- Error handling
- Loading states
- Responsive design

### Using Auth in Components

#### Check if user is authenticated

```typescript
"use client";

import { useAuth } from "@/contexts/AuthContext";

export default function MyComponent() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <div>Please sign in</div>;
  }

  return <div>Welcome, {user?.firstName}!</div>;
}
```

#### Using auth mutations

```typescript
"use client";

import { useAuth } from "@/contexts/AuthContext";

export default function MyComponent() {
  const { login, register, logout } = useAuth();

  const handleLogin = async () => {
    try {
      await login.mutateAsync({
        email: "user@example.com",
        password: "password",
      });
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    await logout.mutateAsync();
  };

  return (
    <div>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
```

#### Using React Query hooks directly

```typescript
"use client";

import { useLogin, useRegister, useCurrentUser } from "@/hooks";

export default function MyComponent() {
  const { data: user } = useCurrentUser();
  const login = useLogin();
  const register = useRegister();

  const handleLogin = async () => {
    await login.mutateAsync({
      email: "user@example.com",
      password: "password",
    });
  };

  return <div>{user?.email}</div>;
}
```

## Features

### Form Validation

- Email format validation
- Password minimum length (8 characters)
- Required field validation
- Real-time error clearing

### Security

- Password visibility toggle
- Token storage in localStorage
- Automatic token refresh on app load
- Token cleanup on logout

### User Experience

- Loading states during API calls
- Clear error messages
- Internationalization (English/Ukrainian)
- Responsive design
- Accessible form controls

### State Management

- React Query for data fetching and caching
- Auth context for global auth state
- Automatic cache invalidation
- Optimistic updates

## Customization

### Styling

All components use Tailwind CSS with custom theme colors:

- `vd-bg`, `vd-soft`, `vd-text`, `vd-muted`
- `vd-accent`, `vd-accent-light`
- `vd-border`

Modify these colors in your Tailwind configuration.

### API Configuration

Update `lib/api/config.ts` to customize:

- Base URL
- API endpoints
- Error handling
- Request/response interceptors

### Translations

Add or modify translations in `messages/en.json` and `messages/uk.json` under the `auth` key.

### Form Fields

To add additional fields (e.g., phone number):

1. Update `RegisterDto` in `types/auth/user.ts`
2. Add field to `SignUpForm.tsx`
3. Add translations for the new field

## Testing

You can test the authentication flow by:

1. Starting your backend API server
2. Setting the correct `NEXT_PUBLIC_API_URL` in `.env.local`
3. Running the Next.js dev server: `npm run dev`
4. Navigating to `/auth`
5. Testing sign up and sign in flows

## Troubleshooting

### CORS Issues

If you encounter CORS errors, ensure your backend API has proper CORS configuration:

```typescript
// Example for Express.js
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
```

### Token Not Persisting

- Check localStorage in browser DevTools
- Ensure `accessToken` key is being set
- Verify token is being sent in Authorization header

### API Errors

- Check Network tab in browser DevTools
- Verify API_BASE_URL is correct
- Check backend logs for errors
- Ensure request/response formats match

## Next Steps

Consider implementing:

- [ ] Protected route wrapper component
- [ ] Email verification flow
- [ ] Password reset functionality
- [ ] Social authentication (Google, Facebook)
- [ ] Refresh token rotation
- [ ] Remember me functionality
- [ ] User profile page
- [ ] Account settings page

## Support

For issues or questions:

1. Check the API documentation
2. Verify environment variables
3. Check browser console for errors
4. Review Network tab for API responses
