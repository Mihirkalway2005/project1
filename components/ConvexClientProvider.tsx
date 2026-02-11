"use client";


import { ReactNode, useMemo } from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ConvexProviderWithAuth } from "convex/react";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export default function ConvexClientProvider({
    children,
    session
}: {
    children: ReactNode;
    session: any | null;
}) {
    // If we have a session with a token, we use it to authenticate
    const useAuth = useMemo(() => {
        return {
            isLoading: false,
            isAuthenticated: !!session?.token,
            fetchAccessToken: async ({ forceRefreshToken }: { forceRefreshToken: boolean }) => {
                // If we needed to refresh, we'd call an API route here.
                // For now, we return the session token. 
                // In a real app, check expiration and refresh if needed.
                return session?.token || null;
            },
        };
    }, [session]);

    return (
        <ConvexProviderWithAuth client={convex} useAuth={() => useAuth}>
            {children}
        </ConvexProviderWithAuth>
    );
}
