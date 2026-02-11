"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { motion } from "framer-motion";

import { Id } from "@/convex/_generated/dataModel";

export function FocusScore({ userId }: { userId: string }) {
    const score = useQuery(api.userStats.getFocusScore, { userId: userId as Id<"users"> });

    // Default to 100 if loading or undefined, or show loader
    const displayScore = score ?? 0;

    // Determine color based on score
    const color = displayScore >= 80 ? "text-green-400" : displayScore >= 50 ? "text-yellow-400" : "text-red-400";
    const ringColor = displayScore >= 80 ? "stroke-green-400" : displayScore >= 50 ? "stroke-yellow-400" : "stroke-red-400";

    return (
        <div className="bg-brand-surface border border-brand-primary/10 rounded-2xl p-6 backdrop-blur-md flex flex-col items-center justify-center relative overflow-hidden">

            {/* Background Glow */}
            <div className={`absolute inset-0 opacity-10 blur-3xl ${displayScore >= 80 ? "bg-green-500" : displayScore >= 50 ? "bg-yellow-500" : "bg-red-500"}`} />

            <h3 className="text-brand-text-secondary font-medium mb-4 relative z-10">Daily Focus Score</h3>

            <div className="relative w-32 h-32 flex items-center justify-center z-10">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="64"
                        cy="64"
                        r="56"
                        className="stroke-white/10 fill-none"
                        strokeWidth="8"
                    />
                    <motion.circle
                        cx="64"
                        cy="64"
                        r="56"
                        className={`${ringColor} fill-none`}
                        strokeWidth="8"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: displayScore / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        style={{
                            pathLength: displayScore / 100,
                            strokeDasharray: "1 1"
                        }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-4xl font-bold ${color}`}>
                        {score === undefined ? "--" : displayScore}
                    </span>
                </div>
            </div>

            <p className="text-xs text-white/40 mt-4 text-center z-10 max-w-[200px]">
                Based on task completion vs plan over the last 3 days.
            </p>
        </div>
    );
}
