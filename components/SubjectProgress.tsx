"use client";

import { motion } from "framer-motion";
import { SubjectStats } from "@/lib/analytics";

export function SubjectProgress({ stats }: { stats: SubjectStats[] }) {
    return (
        <div className="bg-brand-surface border border-brand-primary/10 rounded-2xl p-6 backdrop-blur-md">
            <h3 className="text-brand-text-secondary font-medium mb-4">Subject Progress</h3>

            <div className="space-y-4">
                {stats.map((s) => (
                    <div key={s.subject}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-white">{s.subject}</span>
                            <span className="text-white/50">{s.percentage}%</span>
                        </div>
                        <div className="w-full bg-brand-black h-1.5 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-brand-primary"
                                initial={{ width: 0 }}
                                animate={{ width: `${s.percentage}%` }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                            />
                        </div>
                        <div className="text-xs text-white/30 mt-1">
                            {s.completed}/{s.total} tasks • {s.remainingMinutes}m left
                        </div>
                    </div>
                ))}

                {stats.length === 0 && (
                    <div className="text-white/30 text-sm text-center py-4">
                        No subjects found.
                    </div>
                )}
            </div>
        </div>
    );
}
