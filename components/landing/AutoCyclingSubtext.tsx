"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SUBTEXT_OPTIONS = [
    "An intelligent planner that adapts to your pace, priorities, and pressure.",
    "Stop juggling tasks. Lock in, focus smarter, and make progress every day.",
    "Break big goals into focused action — and actually finish what you start."
];

export function AutoCyclingSubtext() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % SUBTEXT_OPTIONS.length);
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-16 md:h-20 w-full max-w-2xl mx-auto mb-10 relative flex items-center justify-center">
            <AnimatePresence mode="wait">
                <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="text-lg md:text-xl text-brand-lavender/60 leading-relaxed text-center absolute w-full px-4"
                >
                    {SUBTEXT_OPTIONS[index]}
                </motion.p>
            </AnimatePresence>
        </div>
    );
}
