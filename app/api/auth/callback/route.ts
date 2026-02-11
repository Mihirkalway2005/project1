import { workos, clientId } from "@/lib/workos";
import { encrypt } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const code = req.nextUrl.searchParams.get("code");

    // 1. Validate Code
    if (!code) {
        console.error("Auth Error: Missing 'code' parameter.");
        return NextResponse.json({ error: "Missing authorization code" }, { status: 400 });
    }

    // 2. Validate Client ID
    if (!clientId) {
        console.error("Auth Error: Missing WORKOS_CLIENT_ID environment variable.");
        return NextResponse.json({ error: "Server Configuration Error: Client ID missing" }, { status: 500 });
    }

    try {
        // 3. Exchange Code for Profile
        console.log("Exchanging code for user profile...");
        const { user, accessToken } = await workos.userManagement.authenticateWithCode({
            code,
            clientId,
        });

        console.log("Authentication successful for user:", user.email);

        // 4. Create Session (Encrypt)
        // We recreate the session logic here to ensure we set it on the *specific* response object
        const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 1 week
        const sessionPayload = { user, token: accessToken, expires };
        const sessionToken = await encrypt(sessionPayload);

        // 5. Create Response & Redirect
        // Redirect to dashboard with a query param to trigger onboarding check
        const response = NextResponse.redirect(new URL("/dashboard?check_onboarding=true", req.url));

        // 6. Set Secure Cookie
        response.cookies.set("session", sessionToken, {
            expires,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        return response;

    } catch (error: any) {
        // 7. Robust Error Handling
        console.error("Detailed Auth Error:", error);

        // Check for specific WorkOS errors
        const errorMessage = error.message || "Unknown authentication error";

        // Return friendly JSON instead of crashing
        return NextResponse.json({
            error: "Authentication Failed",
            details: errorMessage,
            hint: "Check your WorkOS Redirect URI whitelist or secret keys."
        }, { status: 500 });
    }
}
