"use client";

import { motion } from "framer-motion";
import { Check, Clock, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Task } from "@/types";

interface TaskCardProps {
    task: Task;
    onToggle: (id: string, status: boolean) => void;
}

export function TaskCard({ task, onToggle }: TaskCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            className={cn(
                "relative flex items-center justify-between p-4 mb-3 bg-brand-surface border border-brand-primary/10 rounded-xl backdrop-blur-md transition-all",
                task.isCompleted && "bg-brand-surface opacity-60"
            )}
        >
            <div className="flex items-center gap-4">
                <button
                    onClick={() => onToggle(task.id, !task.isCompleted)}
                    className={cn(
                        "flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all",
                        task.isCompleted
                            ? "bg-brand-primary border-brand-primary"
                            : "border-brand-primary/30 hover:border-brand-primary/60"
                    )}
                >
                    {task.isCompleted && <Check size={16} className="text-black" />}
                </button>

                <div>
                    <h3
                        className={cn(
                            "font-medium text-lg text-white",
                            task.isCompleted && "line-through text-white/50"
                        )}
                    >
                        {task.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-white/50 mt-1">
                        <span className="flex items-center gap-1">
                            <Clock size={12} /> {task.durationMinutes}m
                        </span>
                        <span
                            className={cn(
                                "flex items-center gap-1 px-1.5 py-0.5 rounded",
                                task.difficulty === "easy" && "bg-brand-highlight/10 text-brand-highlight",
                                task.difficulty === "medium" && "bg-brand-secondary/10 text-brand-secondary",
                                task.difficulty === "hard" && "bg-brand-primary/10 text-brand-primary"
                            )}
                        >
                            <BarChart2 size={12} /> {task.difficulty}
                        </span>
                        <span>{task.subject}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
