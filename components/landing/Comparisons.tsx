"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useState } from "react";

const comparisonData = [
    {
        traditional: "Manual data entry nightmares",
        lockin: "One-click Syllabus Import",
    },
    {
        traditional: "Static deadlines that break easily",
        lockin: "Adaptive rescheduling in real-time",
    },
    {
        traditional: "Overwhelming to-do lists",
        lockin: "Intelligent micro-tasking",
    },
    {
        traditional: "No feedback loop on progress",
        lockin: "Focus Scores & Analytics",
    },
];

export const Comparisons = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="py-32 relative z-10 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="grid md:grid-cols-2 gap-8"
                >
                    {/* The Old Way */}
                    <div className="p-10 rounded-3xl border border-white/5 bg-white/5 backdrop-blur-sm grayscale opacity-70 hover:opacity-100 transition-opacity">
                        <h3 className="text-2xl font-bold text-white/50 mb-8 border-b border-white/10 pb-4">
                            Traditional Planners
                        </h3>
                        <ul className="space-y-6">
                            {comparisonData.map((item, i) => {
                                const isHovered = hoveredIndex === i;
                                const isDimmed = hoveredIndex !== null && !isHovered;

                                return (
                                    <motion.li
                                        key={i}
                                        onHoverStart={() => setHoveredIndex(i)}
                                        onHoverEnd={() => setHoveredIndex(null)}
                                        animate={{
                                            opacity: isDimmed ? 0.3 : 1,
                                            scale: isHovered ? 1.02 : 1,
                                            x: isHovered ? 5 : 0,
                                        }}
                                        transition={{ duration: 0.2 }}
                                        className="flex items-center gap-4 text-white/50 cursor-default"
                                    >
                                        <div className={`p-1 bg-red-500/10 rounded-full transition-colors ${isHovered ? "bg-red-500/20" : ""}`}>
                                            <X className={`w-4 h-4 text-red-500 transition-colors ${isHovered ? "text-red-400" : ""}`} />
                                        </div>
                                        <span className={`transition-colors ${isHovered ? "text-red-200" : ""}`}>
                                            {item.traditional}
                                        </span>
                                    </motion.li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* The LockIn Way */}
                    <div className="p-10 rounded-3xl border border-brand-violet/30 bg-brand-violet/5 backdrop-blur-xl relative">
                        <h3 className="text-2xl font-bold text-white mb-8 border-b border-brand-violet/20 pb-4">
                            LockIn.AI
                        </h3>
                        <ul className="space-y-6">
                            {comparisonData.map((item, i) => {
                                const isHovered = hoveredIndex === i;
                                const isDimmed = hoveredIndex !== null && !isHovered;

                                return (
                                    <motion.li
                                        key={i}
                                        onHoverStart={() => setHoveredIndex(i)}
                                        onHoverEnd={() => setHoveredIndex(null)}
                                        animate={{
                                            opacity: isDimmed ? 0.3 : 1,
                                            scale: isHovered ? 1.02 : 1,
                                            x: isHovered ? -5 : 0, // Move slightly left towards the comparison
                                        }}
                                        transition={{ duration: 0.2 }}
                                        className="flex items-center gap-4 text-white cursor-default"
                                    >
                                        <div className={`p-1 bg-brand-violet/20 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.3)] transition-all ${isHovered ? "bg-brand-violet/40 shadow-[0_0_15px_rgba(99,102,241,0.5)]" : ""}`}>
                                            <Check className={`w-4 h-4 text-brand-violet transition-colors ${isHovered ? "text-brand-lavender" : ""}`} />
                                        </div>
                                        <span className={`font-medium transition-colors ${isHovered ? "text-brand-lavender shadow-brand-violet/50 drop-shadow-sm" : ""}`}>
                                            {item.lockin}
                                        </span>
                                    </motion.li>
                                );
                            })}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
