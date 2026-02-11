"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { OnboardingForm } from "@/components/OnboardingForm";
import { redirect } from "next/navigation";
import { Target } from "lucide-react";
import { useEffect } from "react";

export default function OnboardingPage() {
    // We use getCurrentUser to check status. 
    // If null, we might need to ensure they exist, but let's assume dashboard/auth flow handles creation or we can call ensureCurrentUser here.
    // Actually, to be safe, let's just read status.
    const user = useQuery(api.users.getCurrentUser);
    const ensureUser = useMutation(api.users.ensureCurrentUser);

    // Effect to ensure user exists in DB if they land here properly authenticated
    // This covers the case where they might have skipped dashboard
    useEffect(() => {
        // Trigger creation if we can
        ensureUser({});
    }, [ensureUser]);

    // 1. Loading
    if (user === undefined) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="animate-pulse text-white/50">Initializing Onboarding...</div>
            </div>
        );
    }

    // 2. Not Authenticated -> Redirect to Login
    if (user === null) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="text-center">
                    <p className="mb-4">Please sign in to continue.</p>
                    <a href="/login" className="px-4 py-2 bg-blue-600 rounded">Go to Login</a>
                </div>
            </div>
        );
    }

    // 3. Already Onboarded -> Redirect to Dashboard
    if (user.hasCompletedOnboarding) {
        redirect("/dashboard");
    }

    // 4. Show Onboarding
    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 bg-[url('/grid.svg')]">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <div className="flex justify-center mb-4">
                        <div className="p-3 bg-white/10 rounded-full border border-white/10">
                            <Target className="text-blue-500" size={32} />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold mb-2">Welcome to LockIn.AI</h1>
                    <p className="text-white/50">Let&apos;s personalize your experience.</p>
                </div>

                <OnboardingForm />
            </div>
        </div>
    );
}
