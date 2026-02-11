"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Target, MoreHorizontal, BookOpen, Clock } from "lucide-react";
import { Plan } from "@/types";

interface SubjectCardProps {
    plan: Plan;
    isDimmed: boolean;
    onSelect: (planId: string) => void;
    onEdit: (plan: Plan) => void;
    onHover: (planId: string) => void;
    onLeave: () => void;
}

export function SubjectCard({ plan, isDimmed, onSelect, onEdit, onHover, onLeave }: SubjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = () => {
        if (!window.matchMedia("(hover: none)").matches) {
            setIsHovered(true);
            onHover(plan.id);
        }
    };

    const handleMouseLeave = () => {
        if (!window.matchMedia("(hover: none)").matches) {
            setIsHovered(false);
            onLeave();
        }
    };

    const handleInteraction = () => {
        if (window.matchMedia("(hover: none)").matches) {
            // Mobile: Tap to toggle hover
            if (!isHovered) {
                setIsHovered(true);
                onHover(plan.id);
            }
        } else {
            // Desktop: Click to enter
            onSelect(plan.id);
        }
    };

    return (
        <motion.div
            className="relative h-full"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleInteraction}
        >
            {/* VISUAL SUBJECT CARD */}
            <motion.div
                className={`relative h-full bg-brand-surface border border-brand-primary/10 rounded-xl p-6 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300`}
                animate={{
                    opacity: isDimmed ? 0.4 : 1,
                    scale: isDimmed ? 0.98 : (isHovered ? 1.03 : 1), // Slight pop for active
                    filter: isDimmed ? "blur(1px)" : "blur(0px)",
                    borderColor: isHovered ? "rgba(255, 255, 255, 0.3)" : "rgba(255, 255, 255, 0.1)"
                }}
            >
                {/* Glow Effect - Inside the card visual, but behind content */}
                <div className={`absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-secondary blur opacity-0 transition duration-500 ${isHovered ? "opacity-30" : ""}`} />

                {/* Card Content */}
                <div className="relative z-10 space-y-4">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2 flex-wrap">
                            {plan.subjects.slice(0, 3).map(sub => (
                                <span key={sub} className="text-[10px] font-bold px-2 py-1 rounded bg-brand-primary/10 text-brand-text-secondary border border-brand-primary/10 uppercase tracking-wide">
                                    {sub}
                                </span>
                            ))}
                            {plan.subjects.length > 3 && <span className="text-xs text-white/40">+{plan.subjects.length - 3}</span>}
                        </div>

                        {/* Edit Button */}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isDimmed ? 0 : 1 }} // Visible when Active or Idle
                            onClick={(e) => {
                                e.stopPropagation();
                                onEdit(plan);
                            }}
                            className="p-2 -mr-2 -mt-2 bg-white/5 hover:bg-white/20 rounded-full text-white/50 hover:text-white transition-colors"
                        >
                            <MoreHorizontal size={16} />
                        </motion.button>
                    </div>

                    {/* Title */}
                    <div className="relative">
                        <div className="absolute top-0 right-0 -mt-2 -mr-4 p-8 opacity-5 pointer-events-none">
                            <Target size={100} />
                        </div>
                        <h3 className="text-2xl font-bold text-brand-text-primary group-hover:text-brand-highlight transition-colors line-clamp-2 pr-8">
                            {plan.subjects.join(", ")}
                        </h3>
                    </div>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-xs text-white/40 font-medium pt-2">
                        <div className="flex items-center gap-1.5">
                            <BookOpen size={14} />
                            {plan.tasks.length} Missions
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock size={14} />
                            {plan.daysUntilDeadline || 7} Days
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
