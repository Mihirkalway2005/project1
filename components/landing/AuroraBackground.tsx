"use client";

import { motion } from "framer-motion";

export const AuroraBackground = ({
    children,
    className,
}: {
    children?: React.ReactNode;
    className?: string;
}) => {
    return (
        <div className="relative w-full min-h-screen">
            {/* FIXED BACKGROUND LAYER (Z-0) */}
            <div className={`fixed inset-0 z-0 overflow-hidden bg-black pointer-events-none ${className}`}>
                {/* Base Gradient - Deep Space */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-black opacity-90" />

                {/* Animated Aurora Blobs */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0"
                >
                    {/* Blob 1: Electric Blue (Top Left) */}
                    <motion.div
                        animate={{
                            x: [-50, 50, -50],
                            y: [-50, 50, -50],
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 0.8, 0.5],
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-brand-primary rounded-full blur-[120px] mix-blend-screen"
                    />

                    {/* Blob 2: Violet/Purple (Bottom Right) */}
                    <motion.div
                        animate={{
                            x: [50, -50, 50],
                            y: [50, -50, 50],
                            scale: [1, 1.3, 1],
                            opacity: [0.4, 0.7, 0.4],
                        }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-brand-secondary rounded-full blur-[140px] mix-blend-screen"
                    />

                    {/* Blob 3: Soft Cyan (Center Float) */}
                    <motion.div
                        animate={{
                            x: [-30, 30, -30],
                            y: [-20, 20, -20],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[30%] left-[20%] w-[40vw] h-[40vw] bg-brand-highlight rounded-full blur-[100px] mix-blend-screen"
                    />
                </motion.div>

                {/* Noise/Grain Overlay for texture */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            </div>

            {/* CONTENT LAYER (Z-10) */}
            <div className="relative z-10 w-full">
                {children}
            </div>
        </div>
    );
};
