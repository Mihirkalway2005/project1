"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { motion } from "framer-motion";
import { Id } from "@/convex/_generated/dataModel";

export function SubjectProgress({ userId }: { userId: string }) {
    const stats = useQuery(api.userStats.getSubjectStats, { userId: userId as Id<"users"> });

    if (!stats) return <div className="animate-pulse h-32 bg-white/5 rounded-2xl" />;

    return (
        <div className="bg-brand-surface border border-brand-primary/10 rounded-2xl p-6 backdrop-blur-md">
            <h3 className="text-brand-text-secondary font-medium mb-4">Subject Progress</h3>

            <div className="space-y-4">
                {stats.length === 0 ? (
                    <div className="text-white/30 text-sm text-center py-4">
                        No active subjects.
                    </div>
                ) : (
                    stats.map((s) => (
                        <div key={s.name}>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-white font-medium">{s.name}</span>
                                <span className="text-white/50">{s.progress}%</span>
                            </div>
                            <div className="w-full bg-brand-black h-2 rounded-full overflow-hidden border border-white/5">
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: s.color }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${s.progress}%` }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                />
                            </div>
                            <div className="text-xs text-white/30 mt-1">
                                {s.completed}/{s.total} topics completed
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
