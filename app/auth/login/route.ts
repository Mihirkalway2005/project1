import { workos, clientId, redirectUri } from "@/lib/workos";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    if (!clientId) {
        console.error("Auth Error: Missing WORKOS_CLIENT_ID");
        return NextResponse.json({ error: "Configuration Error: Missing Client ID" }, { status: 500 });
    }

    try {
        const searchParams = req.nextUrl.searchParams;
        const screenHint = searchParams.get("screen_hint") || "sign-in";
        const loginHint = searchParams.get("login_hint");

        const authorizationUrl = workos.userManagement.getAuthorizationUrl({
            provider: "authkit",
            clientId,
            redirectUri,
            screenHint: screenHint as any,
            loginHint: loginHint || undefined,
            // Force re-login if explicitly asking to sign in, ensuring account switcher appears
            // if supported by the provider mechanism. 
            // Note: 'prompt' might not be in the strict 'GetAuthorizationUrlOptions' type 
            // depending on version, but typically query params are passed through or we can append.
        });

        // Manual append if SDK type restricts it but API supports it (common in OIDC wrappers)
        // WorkOS standard OIDC param is 'prompt'.
        // Let's modify the URL object directly solely for this feature if SDK doesn't expose it.
        const urlObj = new URL(authorizationUrl);

        // If we want to force the user to "choose their account" or "stop signing in automatically":
        // 1. prompt=login forces a fresh login (ignoring existing session).
        // 2. prompt=select_account forces the account chooser. 
        // 3. max_age=0 ensures any existing session is considered expired.

        if (screenHint === 'sign-in' || screenHint === 'sign-up') {
            // Using both login and select_account if supported, or just login which is strongest for "stop auto sign-in"
            // Start with 'login' as primary to break the loop. 
            // Note: Some OIDC providers error if you send multiple prompts they don't support.
            // Safe bet: prompt=login
            urlObj.searchParams.set('prompt', 'login');

            // Also adding max_age=0 to tell provider "don't reuse old session"
            urlObj.searchParams.set('max_age', '0');
        }

        // Check the final URL
        console.log("Redirecting to WorkOS Auth URL:", urlObj.toString());

        return NextResponse.redirect(urlObj.toString());
    } catch (error: any) {
        console.error("Login Route Error:", error);
        return NextResponse.json({
            error: "Login Failed",
            details: error.message
        }, { status: 500 });
    }
}
