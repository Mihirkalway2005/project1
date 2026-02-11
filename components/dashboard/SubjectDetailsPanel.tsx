"use client";

import { motion } from "framer-motion";
import { Clock, CheckCircle, Target, ArrowRight, Zap, Calendar } from "lucide-react";
import { Plan } from "@/types";

interface SubjectDetailsPanelProps {
    plan: Plan;
    stats: {
        totalHours: number;
        completedHours: number;
        percentage: number;
        remainingHours: number;
    };
    onEnterDashboard?: () => void;
    position?: "left" | "right";
}

export function SubjectDetailsPanel({ plan, stats, onEnterDashboard, position = "right" }: SubjectDetailsPanelProps) {
    // Slide direction
    const initialX = position === "right" ? -10 : 10;

    return (
        <motion.div
            initial={{ opacity: 0, x: initialX }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: initialX }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute z-50 top-1/2 -translate-y-1/2 
                w-[320px] md:w-[380px] min-h-[120%] h-auto
                pointer-events-none md:pointer-events-auto
                ${position === "right"
                    ? "left-[105%] ml-2"
                    : "right-[105%] mr-2"
                }
                
                /* Mobile Fallback */
                max-md:fixed max-md:left-4 max-md:right-4 max-md:bottom-4 max-md:top-auto max-md:translate-y-0 max-md:w-auto max-md:ml-0 max-md:mr-0 max-md:z-[100]
            `}
        >
            {/* Main Panel Container */}
            <div className="bg-brand-black backdrop-blur-xl border-2 border-brand-primary/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-6 relative overflow-hidden">

                {/* Decorative Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />

                {/* Header Section */}
                <div className="space-y-2 relative z-10">
                    <h3 className="text-xl font-bold text-white leading-tight">
                        {plan.subjects.join(", ")}
                    </h3>
                    <div className="flex items-center gap-3 text-xs font-medium text-white/50">
                        <span className="flex items-center gap-1.5 bg-brand-surface px-2 py-1 rounded-md border border-brand-primary/10">
                            <Zap size={12} className="text-brand-primary" />
                            {stats.percentage}% Complete
                        </span>
                        <span className="flex items-center gap-1.5 bg-brand-surface px-2 py-1 rounded-md border border-brand-primary/10">
                            <Calendar size={12} className="text-brand-secondary" />
                            {plan.daysUntilDeadline || 7} Days Left
                        </span>
                    </div>
                </div>

                {/* Progress Visual */}
                <div className="space-y-2">
                    <div className="flex justify-between items-end text-sm">
                        <span className="text-white/70 font-medium">Progress</span>
                        <span className="text-white font-bold">{stats.percentage}%</span>
                    </div>
                    <div className="h-2 w-full bg-brand-black rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary shadow-[0_0_10px_rgba(124,107,255,0.5)]"
                            initial={{ width: 0 }}
                            animate={{ width: `${stats.percentage}%` }}
                            transition={{ duration: 0.6, ease: "circOut", delay: 0.1 }}
                        />
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-brand-surface rounded-xl p-3 border border-brand-primary/10 flex flex-col gap-1 items-center text-center">
                        <div className="text-brand-text-muted text-[10px] uppercase tracking-wider font-bold">Planned</div>
                        <div className="text-brand-text-primary font-bold text-lg">{stats.totalHours}</div>
                    </div>
                    <div className="bg-brand-surface rounded-xl p-3 border border-brand-primary/10 flex flex-col gap-1 items-center text-center">
                        <div className="text-brand-primary/60 text-[10px] uppercase tracking-wider font-bold">Done</div>
                        <div className="text-brand-text-primary font-bold text-lg">{stats.completedHours}</div>
                    </div>
                    <div className="bg-brand-surface rounded-xl p-3 border border-brand-primary/10 flex flex-col gap-1 items-center text-center">
                        <div className="text-brand-highlight/60 text-[10px] uppercase tracking-wider font-bold">Left</div>
                        <div className="text-brand-text-primary font-bold text-lg">{stats.remainingHours}</div>
                    </div>
                </div>

                {/* Footer / CTA */}
                {onEnterDashboard && (
                    <div className="pt-2">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onEnterDashboard();
                            }}
                            className="w-full group py-3 bg-brand-primary text-brand-black hover:bg-brand-highlight text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20"
                        >
                            Enter Dashboard
                            <ArrowRight size={16} className="text-black/60 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
