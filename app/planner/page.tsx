"use client";

import { useRouter } from "next/navigation";
import { StudyForm } from "@/components/StudyForm";
import { useState } from "react";
// import { useMutation } from "convex/react";
// import { api } from "@/convex/_generated/api";

export default function PlannerPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // const createPlan = useMutation(api.tasks.createPlan);

    const handleCreate = async (data: { subjects: string[]; topics: string; hoursPerDay: number; daysUntilDeadline: number }) => {
        setLoading(true);
        try {
            // 1. Generate Plan via LLM
            const res = await fetch("/api/generate-plan", {
                method: "POST",
                body: JSON.stringify(data)
            });
            const { tasks } = await res.json();

            console.log("Generated Tasks:", tasks);

            // 2. Save Plan (Ideally to Convex, falling back to LocalStorage for MVP/Demo)
            const planId = `plan-${Date.now()}`;
            const plan = {
                ...data,
                tasks,
                id: planId,
                createdAt: Date.now()
            };

            // For immediate Hackathon Demo without DB setup:
            if (typeof window !== 'undefined') {
                const existing = localStorage.getItem("lockin_plans");
                const plans = existing ? JSON.parse(existing) : [];
                plans.push(plan);
                localStorage.setItem("lockin_plans", JSON.stringify(plans));

                // Also set this as active plan for immediate redirect convenience
                localStorage.setItem("lockin_active_plan_id", planId);
            }

            router.push("/dashboard");
        } catch (e) {
            console.error("Failed to create plan", e);
            alert("Something went wrong generating the plan.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-black flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-black to-black overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 pointer-events-none"></div>
            <div className="z-10 w-full max-w-2xl">
                <StudyForm onSubmit={handleCreate} isLoading={loading} />
            </div>
        </div>
    )
}
