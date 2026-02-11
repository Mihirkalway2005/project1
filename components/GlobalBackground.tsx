"use client";

import NeuralBackground from "@/components/ui/flow-field-background";

export const GlobalBackground = () => {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            {/* 1. Base Layer: Deep Obsidian */}
            <div className="absolute inset-0 bg-[#0B0B12]" />

            {/* 2. Flow Field Layer */}
            <div className="absolute inset-0 opacity-60">
                <NeuralBackground
                    color="#7C6BFF" // Brand Primary (Indigo/Purple)
                    trailOpacity={0.08}
                    speed={0.6} // Slower, more cinematic speed for background
                    particleCount={600} // Slightly fewer for performance as background
                />
            </div>

            {/* Optional: Subtle Grain for Texture/Cinematic feel */}
            <div className="absolute inset-0 opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
};
