# 🔐 Setting up Authentication (Google Login via WorkOS)

To enable the Login feature, you need to set up WorkOS (it takes 2 minutes).

1. **Create a WorkOS Account**
   - Go to [https://dashboard.workos.com](https://dashboard.workos.com)
   - Create a new environment.

2. **Configure Redirect URI**
   - Go to **Configuration**.
   - Add `http://localhost:3000/auth/callback` to your Redirect UTIs.

3. **Get API Keys**
   - Copy the `Client ID` and `API Key`.
   - Paste them into your `.env.local` file as `WORKOS_CLIENT_ID` and `WORKOS_API_KEY`.

4. **Enable Google Auth**
   - Go to **Authentication** > **Providers** (or User Management > AuthKit).
   - Enable "Google OAuth" (or use the hosted AuthKit UI).

5. **Restart Server**
   - Run `bun dev` to see the Login button working!
