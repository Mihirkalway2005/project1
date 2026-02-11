"use client";

import React from "react";
import NeuralBackground from "@/components/ui/flow-field-background";

export default function NeuralHeroDemo() {
    return (
        // Container must have a defined height, or use h-screen
        <div className="relative w-full h-screen">
            <div className="absolute inset-x-0 top-20 text-center z-10 pointer-events-none">
                <h1 className="text-4xl font-bold text-white mb-4">Neural Flow Field</h1>
                <p className="text-white/70">Interactive particle system with mouse repulsion</p>
            </div>
            <NeuralBackground
                color="#00ffff" // High visibility Cyan
                trailOpacity={0.08} // Start fading slower
                speed={1.2} // Faster
                particleCount={1000}
            />
        </div>
    );
}
