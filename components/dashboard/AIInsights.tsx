"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { BrainCircuit, AlertTriangle, CheckCircle } from "lucide-react";
import { Id } from "@/convex/_generated/dataModel";

export function AIInsights({ userId }: { userId: string }) {
    // We can fetch data to generate insights client-side or use a specific query.
    // Let's use getFocusScore and getTodaysMissions to look for patterns for now.
    // In a real app, this would be a dedicated "getInsights" query from an AI agent.

    const score = useQuery(api.userStats.getFocusScore, { userId: userId as Id<"users"> });
    const missions = useQuery(api.studyPlan.getTodaysMissions, { userId: userId as Id<"users"> });

    if (score === undefined || missions === undefined) return null;

    // Simple Rule-Based Insight Generation (MVP)
    let insight = {
        type: "neutral",
        title: "Analyzing performance...",
        message: "Keep consistent to see more insights.",
        icon: BrainCircuit,
        color: "text-white"
    };

    const overdueCount = 0; // we don't have this in missions query yet, but we have 'skipped' status tasks maybe?
    // Actually missions only returns today's tasks.

    if (score < 50) {
        insight = {
            type: "warning",
            title: "Focus Risk Detected",
            message: "Your focus score has dropped. You've skipped high-priority tasks recently. Completing just one high-priority task today will stop the slide.",
            icon: AlertTriangle,
            color: "text-red-400"
        };
    } else if (score >= 90) {
        insight = {
            type: "success",
            title: "Momentum Builder",
            message: "You are crushing your plan. Consider adding a 'Revision' block for tomorrow to solidify these gains.",
            icon: CheckCircle,
            color: "text-green-400"
        };
    } else if (missions.some(m => m.priority === "high" && m.status === "pending")) {
        insight = {
            type: "action",
            title: "Priority First",
            message: "You have pending high-priority missions. Tackle 'Advanced Calculus' first to maximize your score impact.",
            icon: BrainCircuit,
            color: "text-blue-400"
        };
    }

    return (
        <div className="bg-brand-surface/50 border border-brand-primary/10 rounded-2xl p-6 backdrop-blur-md">
            <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full bg-white/5 ${insight.color}`}>
                    <insight.icon size={24} />
                </div>
                <div>
                    <h3 className={`font-medium mb-1 ${insight.color}`}>{insight.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">
                        {insight.message}
                    </p>
                </div>
            </div>
        </div>
    );
}
