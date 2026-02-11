"use client";

import { useQuery, useMutation } from "convex/react";
import { useEffect } from "react";
import { api } from "@/convex/_generated/api";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { TodaysMissions } from "@/components/dashboard/TodaysMissions";
import { SubjectProgress } from "@/components/dashboard/SubjectProgress";
import { FocusScore } from "@/components/dashboard/FocusScore";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { Id } from "@/convex/_generated/dataModel";
import { redirect } from "next/navigation";

export default function DashboardPage() {
    const user = useQuery(api.users.getCurrentUser);
    const ensureCurrentUser = useMutation(api.users.ensureCurrentUser);

    useEffect(() => {
        // Fire once on mount. 
        // If the user is authenticated, this ensures their record exists.
        // If not authenticated, it returns null and does nothing harmful.
        ensureCurrentUser();
    }, []); // Empty dependency array to run ONLY once on mount

    // 1. Loading State
    if (user === undefined) {
        return (
            <DashboardLayout>
                <div className="flex h-[50vh] items-center justify-center text-white/50 animate-pulse">
                    Loading dashboard...
                </div>
            </DashboardLayout>
        );
    }

    // 2. Not Authenticated
    if (user === null) {
        return (
            <DashboardLayout>
                <div className="flex flex-col h-[50vh] items-center justify-center text-white/50">
                    <div className="text-center">
                        <p className="mb-4">Not authenticated.</p>
                        <a href="/login" className="px-4 py-2 bg-blue-600 rounded text-white">Sign In</a>
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    // 3. Strict Onboarding Gate
    if (!user.hasCompletedOnboarding) {
        redirect("/onboarding");
    }

    // 4. Render Dashboard
    return (
        <DashboardLayout user={user}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Focus Score & Progress */}
                <div className="space-y-8">
                    <FocusScore userId={user._id} />
                    <SubjectProgress userId={user._id} />
                </div>

                {/* Middle Column: Missions (Wider) */}
                <div className="lg:col-span-2 space-y-8">
                    <AIInsights userId={user._id} />
                    <TodaysMissions userId={user._id} />
                </div>
            </div>
        </DashboardLayout>
    );
}
