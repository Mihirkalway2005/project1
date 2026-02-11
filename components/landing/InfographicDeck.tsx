"use client";

import { motion } from "framer-motion";
import { Upload, Brain, Target } from "lucide-react";
import { useState } from "react";

const cards = [
    {
        title: "Upload Syllabus",
        subtitle: "One-click PDF parsing",
        icon: Upload,
        color: "text-brand-violet",
    },
    {
        title: "AI Breakdown",
        subtitle: "Smart task chunking",
        icon: Brain,
        color: "text-brand-indigo",
    },
    {
        title: "Adaptive Focus",
        subtitle: "Dynamic scheduling",
        icon: Target,
        color: "text-brand-blue",
    },
];

export const InfographicDeck = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className="mt-20 md:mt-28 lg:mt-32 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10 perspective-1000">
            {cards.map((card, index) => {
                const isHovered = hoveredIndex === index;
                const isAnyHovered = hoveredIndex !== null;

                let animateState = {};

                if (hoveredIndex === null) {
                    // DEFAULT STATE: Side by side, pure grid/flex layout
                    animateState = {
                        x: 0,
                        y: 0,
                        scale: 1,
                        opacity: 1,
                        zIndex: 0,
                    };
                } else if (isHovered) {
                    // HOVERED STATE: Lifts up, scales up, on top
                    animateState = {
                        x: 0,
                        y: -10, // Slight lift
                        scale: 1.05,
                        opacity: 1,
                        zIndex: 50,
                        transition: { type: "spring", stiffness: 300, damping: 20 }
                    };
                } else {
                    // SIBLING STATE: Stacks behind
                    const diff = index - hoveredIndex;
                    const dist = Math.abs(diff);
                    const direction = diff > 0 ? 1 : -1;

                    // Calculate collapse distance
                    // We want the cards to move towards the hovered card
                    // Default gap is roughly 32px (gap-8) + width (220px) = ~252px center-to-center
                    // We want them to end up at ~30px offset
                    // Movement = (i-h) * (StackOffset - (CardWidth + Gap))
                    // For simplicity/responsiveness, we'll use a fixed pixel shift relative to direction

                    // If I am to the RIGHT of hovered (diff > 0), I move LEFT (-)
                    // If I am to the LEFT of hovered (diff < 0), I move RIGHT (+)

                    // Desktop Width approx 240px + 40px gap = 280px spacing
                    // Target offset = 40px
                    // Shift needed = 280 - 40 = 240px

                    const shiftAmount = 240 * dist; // Approx collapse

                    animateState = {
                        x: direction * -1 * shiftAmount + (direction * 40 * dist), // Move towards center + retain offset
                        y: dist * 10,  // Stack downwards
                        scale: 1 - (dist * 0.05), // Get smaller
                        opacity: 1 - (dist * 0.2), // Fade slightly
                        zIndex: 40 - dist, // Lower z-index
                        transition: { type: "spring", stiffness: 300, damping: 20 }
                    };
                }

                return (
                    <motion.div
                        key={index}
                        onHoverStart={() => setHoveredIndex(index)}
                        onHoverEnd={() => setHoveredIndex(null)}
                        animate={animateState}
                        className={`
              relative flex flex-col items-center justify-center 
              w-[220px] md:w-[240px] h-[160px] 
              bg-brand-surface border border-brand-primary/18 
              rounded-2xl p-6 shadow-lg cursor-pointer
              group isolate overflow-hidden
            `}
                    >
                        {/* Gradient tint on hover */}
                        <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                        {/* Icon Backplate & Icon */}
                        <div className={`
                            relative z-10 p-3 mb-3 rounded-xl 
                            bg-brand-primary/12 border border-brand-primary/20 
                            group-hover:bg-brand-primary/20 group-hover:border-brand-primary/40 
                            group-hover:shadow-[0_0_15px_rgba(124,107,255,0.2)]
                            transition-all duration-300
                        `}>
                            <card.icon className="w-6 h-6 text-brand-text-secondary group-hover:text-brand-primary transition-colors duration-300" />
                        </div>

                        <h3 className="relative z-10 text-brand-text-primary font-semibold mb-1 group-hover:text-brand-text-primary transition-colors">{card.title}</h3>
                        <p className="relative z-10 text-brand-text-muted text-xs group-hover:text-brand-highlight transition-colors">{card.subtitle}</p>
                    </motion.div>
                );
            })}
        </div>
    );
};
