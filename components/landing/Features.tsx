"use client";

import { motion } from "framer-motion";
import { BookOpen, Calendar, Target, TrendingUp } from "lucide-react";
import { useState } from "react";

const features = [
    {
        icon: BookOpen,
        title: "Upload Syllabus",
        desc: "Drop your PDF or enter topics. We extract the tasks instantly.",
        color: "text-brand-text-secondary",
        bg: "bg-brand-primary/10",
        border: "border-brand-primary/20"
    },
    {
        icon: Target,
        title: "Micro-Task Breakdown",
        desc: "AI splits giant projects into 30-min bite-sized focus blocks.",
        color: "text-brand-primary",
        bg: "bg-brand-surface",
        border: "border-brand-primary/20"
    },
    {
        icon: Calendar,
        title: "Adaptive Schedule",
        desc: "We fill your calendar gaps automatically. Miss a task? We rescale.",
        color: "text-brand-highlight",
        bg: "bg-brand-secondary/10",
        border: "border-brand-secondary/20"
    },
    {
        icon: TrendingUp,
        title: "Focus Score",
        desc: "Track your 'LockIn' consistency and watch your productivity soar.",
        color: "text-brand-text-primary",
        bg: "bg-brand-highlight/10",
        border: "border-brand-highlight/20"
    },
];

export const Features = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="py-24 relative z-10 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">How LockIn Works</h2>
                    <p className="text-xl text-white/50 max-w-2xl mx-auto">From chaos to completion.</p>
                </motion.div>

                {/* Deck Container - Horizontal at md breakpoint */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-4 min-h-[250px] isolate">
                    {features.map((f, i) => {
                        const isHovered = hoveredIndex === i;
                        const isSibling = hoveredIndex !== null && !isHovered;

                        // Stack Logic Calculation
                        let x = 0;
                        let y = 0;
                        let scale = 1;
                        let opacity = 1;
                        let zIndex = 0;
                        let rotate = 0;

                        if (hoveredIndex !== null) {
                            const dist = hoveredIndex - i;     // e.g., if hovered=2, i=0 -> dist=2
                            const absDist = Math.abs(dist);

                            if (isHovered) {
                                scale = 1.1;
                                zIndex = 50;
                                opacity = 1;
                                y = -5;
                            } else {
                                // Slide BEHIND the hovered card (Horizontal Collapse)
                                // Card width ~300px. Gap ~16px.
                                // We want to pull them in so they stack behind.
                                // If I am left (dist > 0), move right (positive x).
                                // Move slightly less than full width to show a "fan" or "stack" edge.
                                // Stride = 260px.
                                x = dist * 280;

                                // Vertical offset for visual stacking depth
                                y = absDist * 8; // Stack downwards slightly

                                // Scale down slightly per step to simulate depth
                                scale = 1 - (absDist * 0.05);

                                // Reduce opacity
                                opacity = 1 - (absDist * 0.15);

                                // Lower Z-index based on distance
                                zIndex = 40 - absDist;
                            }
                        }

                        return (
                            <motion.div
                                key={i}
                                onHoverStart={() => setHoveredIndex(i)}
                                onHoverEnd={() => setHoveredIndex(null)}
                                animate={{
                                    x: (typeof window !== 'undefined' && window.innerWidth > 768) ? x : 0,
                                    y: y,
                                    scale: scale,
                                    zIndex: zIndex,
                                    opacity: opacity,
                                    rotate: rotate
                                }}
                                transition={{ type: "spring", stiffness: 250, damping: 25 }}
                                className={`
                                    w-full max-w-[320px] h-[200px] 
                                    p-6 rounded-2xl
                                    border ${f.border} ${f.bg} 
                                    backdrop-blur-3xl relative overflow-hidden
                                    flex flex-col justify-center gap-4
                                    cursor-pointer
                                    transition-colors duration-300
                                    ${isHovered ? 'shadow-[0_0_60px_-10px_rgba(124,107,255,0.6)] border-brand-primary/40' : 'shadow-none'}
                                `}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-xl w-fit ${f.bg} ring-1 ring-white/10`}>
                                        <f.icon className={`w-6 h-6 ${f.color}`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">{f.title}</h3>
                                </div>

                                <p className="text-white/60 text-sm leading-relaxed max-w-[90%]">{f.desc}</p>

                                {/* Internal Glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition-opacity duration-300 pointer-events-none"
                                    style={{ opacity: isHovered ? 1 : 0 }}
                                />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
