# OAuth Provider Setup Guide

This guide will help you set up Google, GitHub, and Facebook OAuth providers for your application.

## Quick Setup

1. **Edit `.env.local`** file in the root directory
2. Replace the placeholder values with your actual OAuth credentials
3. Restart your development server (`npm run dev`)

---

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth client ID**
5. Choose **Web application**
6. Add authorized redirect URI:
   - Development: `http://localhost:3000/api/auth/callback/google`
   - Production: `https://your-domain.vercel.app/api/auth/callback/google`
7. Copy the **Client ID** and **Client Secret**
8. Add them to `.env.local`:
   ```
   GOOGLE_CLIENT_ID=your-actual-client-id
   GOOGLE_CLIENT_SECRET=your-actual-client-secret
   ```

---

## GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in the form:
   - **Application name**: Your app name (e.g., "BUKC Online")
   - **Homepage URL**: `http://localhost:3000` (or your production URL)
   - **Authorization callback URL**: 
     - Development: `http://localhost:3000/api/auth/callback/github`
     - Production: `https://your-domain.vercel.app/api/auth/callback/github`
4. Click **Register application**
5. Copy the **Client ID** and generate a **Client Secret**
6. Add them to `.env.local`:
   ```
   GITHUB_CLIENT_ID=your-actual-client-id
   GITHUB_CLIENT_SECRET=your-actual-client-secret
   ```

---

## Facebook OAuth Setup

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Click **My Apps** → **Create App**
3. Choose **Consumer** or **None** as the app type
4. Fill in app details and create the app
5. Go to **Settings** → **Basic**
6. Add **App Domains**: `localhost` (and your production domain)
7. Click **Add Platform** → **Website**
8. Add **Site URL**: `http://localhost:3000` (or your production URL)
9. Go to **Settings** → **Basic** and copy:
   - **App ID**
   - **App Secret** (click Show)
10. Add them to `.env.local`:
    ```
    FACEBOOK_CLIENT_ID=your-actual-app-id
    FACEBOOK_CLIENT_SECRET=your-actual-app-secret
    ```

---

## Important Notes

- **Never commit `.env.local`** to Git (it's already in `.gitignore`)
- **Restart your dev server** after updating environment variables
- The app will **only show sign-in buttons** for providers that are properly configured
- If no providers are configured, you'll see a helpful message on the signin page

---

## Testing

After setting up your OAuth providers:

1. Restart your development server
2. Navigate to `/signin`
3. You should see buttons for the providers you configured
4. Click a provider button to test the OAuth flow

---

## Troubleshooting

### "OAuth client was not found" (Google)
- Verify your Client ID and Secret are correct
- Check that the redirect URI matches exactly
- Ensure the Google+ API is enabled

### "404 Page not found" (GitHub)
- Verify your Client ID is correct (not a placeholder)
- Check that the redirect URI matches exactly
- Ensure the OAuth app is created and active

### "Invalid App ID" (Facebook)
- Verify your App ID and Secret are correct
- Check that your app is in development mode (or approved)
- Ensure the redirect URI is added to your app settings

---

## For Production (Vercel)

When deploying to Vercel:

1. Go to your Vercel project settings
2. Navigate to **Environment Variables**
3. Add all the environment variables from `.env.local`
4. Update redirect URIs in each OAuth provider to use your Vercel domain
5. Redeploy your application

