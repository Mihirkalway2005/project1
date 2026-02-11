"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";

export function TodaysMissions({ userId }: { userId: string | undefined }) {
    // If no userId, return null or loader
    if (!userId) return null;

    const missions = useQuery(api.studyPlan.getTodaysMissions, { userId });
    const completeTask = useMutation(api.studyPlan.completeTask);

    const [completingId, setCompletingId] = useState<string | null>(null);

    if (missions === undefined) {
        return <div className="text-white/50 animate-pulse">Loading missions...</div>;
    }

    const handleComplete = async (taskId: any) => {
        setCompletingId(taskId);
        await completeTask({ taskId });
        setCompletingId(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white tracking-tight">Today's Missions</h2>
                <div className="text-sm text-white/50">
                    {missions.length} tasks remaining
                </div>
            </div>

            {missions.length === 0 ? (
                <div className="p-8 border border-brand-primary/20 bg-brand-primary/5 rounded-2xl text-center backdrop-blur-sm">
                    <h3 className="text-xl font-medium text-brand-primary mb-2">Ahead of Schedule</h3>
                    <p className="text-white/60 mb-6 max-w-md mx-auto">
                        You've completed all critical tasks for today. Take a break or advance to next topics if you're feeling ambitious.
                    </p>
                    {/* Optional actions could go here */}
                </div>
            ) : (
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {missions.map((task, idx) => (
                            <motion.div
                                key={task._id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2, delay: idx * 0.05 }}
                                className={`group relative p-4 rounded-xl border transition-all hover:border-brand-primary/30
                            ${task.priority === 'high' ? 'bg-gradient-to-r from-brand-primary/10 to-transparent border-brand-primary/20' : 'bg-white/5 border-white/10'}
                        `}
                            >
                                <div className="flex items-start gap-4">
                                    <button
                                        onClick={() => handleComplete(task._id)}
                                        disabled={!!completingId}
                                        className="mt-1 text-white/30 hover:text-brand-primary transition-colors disabled:opacity-50"
                                    >
                                        {completingId === task._id ? (
                                            <Clock className="w-6 h-6 animate-spin text-brand-primary" />
                                        ) : (
                                            <Circle className="w-6 h-6" />
                                        )}
                                    </button>

                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h4 className="font-semibold text-white text-lg leading-tight">
                                                {task.title}
                                            </h4>
                                            {task.priority === 'high' && (
                                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-brand-primary/20 text-brand-primary border border-brand-primary/20">
                                                    High Priority
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-white/50">
                                            <span className="flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5" />
                                                {task.plannedDuration} min
                                            </span>
                                            <span className="capitalize px-2 py-0.5 rounded bg-white/5 text-white/70 text-xs border border-white/5">
                                                {task.taskType}
                                            </span>
                                            {task.difficulty === 'hard' && (
                                                <span className="text-red-400/80 text-xs flex items-center gap-1">
                                                    Hard
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => {/* Start timer/focus mode */ }}
                                            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                                        >
                                            <ArrowRight className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
