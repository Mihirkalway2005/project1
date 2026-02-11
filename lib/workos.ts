import { WorkOS } from '@workos-inc/node';

const apiKey = process.env.WORKOS_API_KEY;

if (!apiKey) {
    console.warn("⚠️ WORKOS_API_KEY is missing. Auth will fail.");
}

export const workos = new WorkOS(apiKey || "placeholder-key-to-avoid-crash");

export const clientId = process.env.WORKOS_CLIENT_ID || "";
export const redirectUri = process.env.WORKOS_REDIRECT_URI || "http://localhost:3000/api/auth/callback";
