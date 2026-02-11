"use client";

import { motion } from "framer-motion";
import { Clock, CheckCircle, Target, ArrowRight } from "lucide-react";
import { Plan } from "@/types";
import { Task } from "@/types";

interface SubjectStatsOverlayProps {
    plan: Plan;
    stats: {
        totalHours: number;
        completedHours: number;
        percentage: number;
        remainingHours: number;
    };
    onEnterDashboard?: () => void;
    position?: "left" | "right"; // New prop for side positioning
}

export function SubjectStatsOverlay({ plan, stats, onEnterDashboard, position = "right" }: SubjectStatsOverlayProps) {
    // Determine slide direction based on position
    const initialX = position === "right" ? -20 : 20;

    return (
        <motion.div
            initial={{ opacity: 0, x: initialX, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: initialX, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`absolute z-50 top-0 w-[240px] md:w-[280px] h-full pointer-events-none md:pointer-events-auto
                ${position === "right"
                    ? "left-full ml-4"
                    : "right-full mr-4"
                }
                
                /* Mobile Fallback: Bottom Sheet style or just overlay if needed, 
                   but per spec "Hover-based stats dialog becomes tap-based" 
                   and "Tap outside closes it". 
                   For now, we stick to side panel on desktop, 
                   but we might need to override for mobile if it goes offscreen.
                */
                max-md:left-0 max-md:right-0 max-md:top-auto max-md:bottom-full max-md:mb-2 max-md:ml-0 max-md:mr-0 max-md:w-full max-md:h-auto
            `}
        >
            <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-5 shadow-2xl overflow-hidden h-full flex flex-col justify-center">

                {/* Decorative background glow */}
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-brand-violet/20 rounded-full blur-2xl" />

                <div className="relative z-10 space-y-4">
                    <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs text-white/50 uppercase tracking-widest font-medium">
                            <span>Status</span>
                            <span>{stats.percentage}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-brand-violet to-brand-indigo"
                                initial={{ width: 0 }}
                                animate={{ width: `${stats.percentage}%` }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/5 rounded-lg p-2.5 flex flex-col gap-1">
                            <div className="text-white/40 text-xs flex items-center gap-1">
                                <Clock size={10} /> Planned
                            </div>
                            <div className="text-white font-medium text-sm">
                                {stats.totalHours}h
                            </div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2.5 flex flex-col gap-1">
                            <div className="text-white/40 text-xs flex items-center gap-1">
                                <CheckCircle size={10} /> Done
                            </div>
                            <div className="text-white font-medium text-sm">
                                {stats.completedHours}h
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-white/60 pt-3 border-t border-white/5">
                        <span className="flex items-center gap-1.5">
                            <Target size={12} className="text-brand-violet" />
                            {stats.remainingHours > 0 ? (
                                <>{stats.remainingHours}h remaining</>
                            ) : (
                                <span className="text-brand-violet">Complete!</span>
                            )}
                        </span>
                    </div>

                    {onEnterDashboard && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onEnterDashboard();
                            }}
                            className="w-full mt-2 py-2.5 bg-brand-violet/20 hover:bg-brand-violet/30 text-brand-lavender border border-brand-violet/20 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-2 pointer-events-auto"
                        >
                            Enter Dashboard <ArrowRight size={12} />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
