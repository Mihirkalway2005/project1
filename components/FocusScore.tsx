"use client";

import { motion } from "framer-motion";
import { getMotivationalMessage } from "@/lib/focusScore";

export function FocusScore({ score, stats }: { score: number; stats: { streakDays: number; completedTasks: number; totalTasks: number } }) {
    const message = getMotivationalMessage(score);

    return (
        <div className="bg-brand-surface border border-brand-primary/10 rounded-2xl p-6 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-brand-text-secondary font-medium">Focus Score</h3>
                <motion.div
                    key={score}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`text-4xl font-bold ${score > 80 ? 'text-brand-primary' : score > 50 ? 'text-brand-secondary' : 'text-brand-text-muted'}`}
                >
                    {score}
                </motion.div>
            </div>

            <div className="w-full bg-brand-black h-2 rounded-full overflow-hidden mb-4">
                <motion.div
                    className="h-full bg-gradient-to-r from-brand-secondary to-brand-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                />
            </div>

            <p className="text-sm text-white/60 mb-4">{message}</p>

            <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-brand-black rounded-lg">
                    <div className="text-xs text-white/50">Streak</div>
                    <div className="text-xl font-bold text-white">{stats?.streakDays || 0}🔥</div>
                </div>
                <div className="p-2 bg-black/20 rounded-lg">
                    <div className="text-xs text-white/50">Done</div>
                    <div className="text-xl font-bold text-white">{stats?.completedTasks || 0}</div>
                </div>
                <div className="p-2 bg-black/20 rounded-lg">
                    <div className="text-xs text-white/50">Pending</div>
                    <div className="text-xl font-bold text-white">{stats?.totalTasks - stats?.completedTasks || 0}</div>
                </div>
            </div>
        </div>
    );
}
