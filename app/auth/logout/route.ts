import { clearSession } from "@/lib/session";
import { workos, clientId } from "@/lib/workos";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    // Clear local session
    await clearSession();

    // WorkOS AuthKit Logout requires sessionId which we don't store locally.
    // To enable "Switch Account", we rely on the Login route using prompt='login'

    return NextResponse.redirect(new URL("/", req.url));
}
