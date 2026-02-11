"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const ScrollTarget = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Adjusted animation ranges for distinct morphing
    // Phase 1: Text Disintegration (Scroll 0.2 -> 0.4)
    const textOpacity = useTransform(smoothProgress, [0.2, 0.4], [1, 0]);
    const textScale = useTransform(smoothProgress, [0.2, 0.4], [1, 5]); // Text explodes outward
    const textBlur = useTransform(smoothProgress, [0.2, 0.4], ["0px", "50px"]); // Heavy blur transition

    // Phase 2: Logo Reformation (Scroll 0.4 -> 0.6)
    const targetOpacity = useTransform(smoothProgress, [0.4, 0.55], [0, 1]);
    const targetScale = useTransform(smoothProgress, [0.4, 0.55], [0, 1]); // Logo zooms in
    const targetY = useTransform(smoothProgress, [0.4, 0.6], [0, 0]); // Keep it centered, no vertical fly-in to avoid text confusion

    return (
        <div ref={containerRef} className="h-[300vh] relative mb-64">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center w-full overflow-hidden">

                {/* Deconstructable Text */}
                <motion.h2
                    style={{
                        opacity: textOpacity,
                        scale: textScale,
                        filter: useTransform(textBlur, (v) => `blur(${v})`)
                    }}
                    className="text-8xl md:text-9xl font-bold text-white tracking-tighter absolute z-10 text-center width-full"
                >
                    LOCKING IN
                </motion.h2>

                {/* Target Logo Appearing */}
                <motion.div
                    style={{
                        opacity: targetOpacity,
                        scale: targetScale,
                        y: targetY
                    }}
                    className="relative z-20"
                >
                    <img src="/logo.svg" alt="LockIn Logo" className="w-64 h-64 drop-shadow-[0_0_80px_rgba(124,107,255,1)]" />
                    <motion.div
                        className="absolute inset-0 bg-brand-primary rounded-full blur-3xl -z-10"
                        animate={{ opacity: [0.3, 0.8, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </motion.div>
            </div>
        </div>
    );
};
