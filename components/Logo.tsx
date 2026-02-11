import React from "react";
import { Target } from "lucide-react";

interface LogoProps {
    className?: string;
    variant?: "icon" | "full";
}

export const Logo = ({ className = "", variant = "full" }: LogoProps) => {
    return (
        <div className={`flex items-center gap-2 group ${className}`}>
            {/* LOGO ICON - TARGET */}
            <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-brand-primary/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Target className="w-8 h-8 text-brand-primary transition-transform group-hover:scale-110 duration-300 relative z-10" />
            </div>

            {/* WORDMARK */}
            {variant === "full" && (
                <span className="text-xl font-bold tracking-tighter text-white">
                    LockIn.ai
                </span>
            )}
        </div>
    );
};
