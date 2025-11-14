# Quick OAuth Setup Guide

## Step 1: Open .env.local File

You can edit `.env.local` using:
- **VS Code**: Right-click `.env.local` → Open
- **Notepad**: Open with any text editor
- **Command**: `notepad .env.local` (in PowerShell)

---

## Step 2: Get OAuth Credentials

### Option A: Google OAuth (Easiest to start)

1. Go to: https://console.cloud.google.com/
2. Create/Select a project
3. Go to **APIs & Services** → **Credentials**
4. Click **+ CREATE CREDENTIALS** → **OAuth client ID**
5. Choose **Web application**
6. Add **Authorized redirect URIs**:
   ```
   http://localhost:3000/api/auth/callback/google
   ```
7. Copy the **Client ID** and **Client Secret**
8. Replace in `.env.local`:
   ```
   GOOGLE_CLIENT_ID=paste-your-client-id-here
   GOOGLE_CLIENT_SECRET=paste-your-client-secret-here
   ```

### Option B: GitHub OAuth

1. Go to: https://github.com/settings/developers
2. Click **New OAuth App**
3. Fill in:
   - **Application name**: `BUKC Online` (or any name)
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click **Register application**
5. Copy **Client ID**
6. Click **Generate a new client secret** and copy it
7. Replace in `.env.local`:
   ```
   GITHUB_CLIENT_ID=paste-your-client-id-here
   GITHUB_CLIENT_SECRET=paste-your-client-secret-here
   ```

### Option C: Facebook OAuth

1. Go to: https://developers.facebook.com/
2. Click **My Apps** → **Create App**
3. Choose **Consumer** → **Next**
4. Fill app details → **Create App**
5. Go to **Settings** → **Basic**
6. Add **App Domains**: `localhost`
7. Click **+ Add Platform** → **Website**
8. Add **Site URL**: `http://localhost:3000`
9. Copy **App ID** and **App Secret** (click Show)
10. Replace in `.env.local`:
    ```
    FACEBOOK_CLIENT_ID=paste-your-app-id-here
    FACEBOOK_CLIENT_SECRET=paste-your-app-secret-here
    ```

---

## Step 3: Edit .env.local

Your `.env.local` file should look like this (replace the placeholder values):

```env
# NextAuth Configuration
AUTH_SECRET=O7RoEUBQ1QQMftmc0VC+AGbA5UxkQ7T3Qz0pddyvr8M=
AUTH_URL=http://localhost:3000

# Google OAuth (Replace these)
GOOGLE_CLIENT_ID=123456789-abc123.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxx

# GitHub OAuth (Replace these)
GITHUB_CLIENT_ID=your-actual-github-client-id
GITHUB_CLIENT_SECRET=your-actual-github-client-secret

# Facebook OAuth (Replace these)
FACEBOOK_CLIENT_ID=your-actual-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-actual-facebook-app-secret
```

**Important:**
- Keep `AUTH_SECRET` as is (already generated)
- Replace ONLY the placeholder values (the ones that say "your-...")
- Don't add quotes around the values
- Save the file after editing

---

## Step 4: Restart Dev Server

1. Stop the current server: Press `Ctrl+C` in the terminal
2. Start again: `npm run dev`
3. Go to: http://localhost:3000/signin
4. You should now see sign-in buttons for the providers you configured!

---

## Quick Test (Google - Recommended First)

Google is usually the easiest to set up:

1. **Quick Setup**: https://console.cloud.google.com/apis/credentials
2. **Time**: ~5 minutes
3. **Redirect URI**: `http://localhost:3000/api/auth/callback/google`

Once Google works, you can add GitHub and Facebook the same way.

---

## Troubleshooting

**"OAuth client was not found"**
- Double-check your Client ID and Secret
- Make sure redirect URI matches exactly
- Ensure no extra spaces in `.env.local`

**Buttons don't appear**
- Restart the dev server after editing `.env.local`
- Check that values don't contain "your-" placeholder text
- Verify file is saved

**Still seeing warning message**
- Make sure you saved `.env.local`
- Restart the dev server
- Check that credentials are valid (not placeholders)

