"use client";

import Link from "next/link";
import { Home, LogOut, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";

interface NavbarProps {
    user?: any;
}

export function Navbar({ user }: NavbarProps) {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-brand-black/90 to-transparent backdrop-blur-md border-b border-white/5">
            <div className="flex items-center gap-6">
                <Link
                    href="/"
                    className="hover:opacity-80 transition-opacity"
                >
                    <Logo />
                </Link>
                <Link
                    href="/"
                    className={cn(
                        "flex items-center gap-1.5 text-sm font-medium transition-colors",
                        pathname === "/" ? "text-brand-primary" : "text-brand-text-secondary hover:text-brand-primary"
                    )}
                >
                    <Home size={16} />
                    Home
                </Link>
                {/* Main Dashboard Link */}
                <Link
                    href={user ? "/dashboard" : "/login"}
                    className={cn(
                        "flex items-center gap-1.5 text-sm font-medium transition-colors",
                        pathname === "/dashboard" ? "text-brand-primary" : "text-brand-text-secondary hover:text-brand-primary"
                    )}
                >
                    <LayoutDashboard size={16} />
                    Dashboard
                </Link>
            </div>

            <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 pl-4 border-l border-white/10">
                            <span className="text-xs text-white/50 hidden md:block">
                                {user.email || user.firstName}
                            </span>
                            <a
                                href="/auth/logout"
                                className="p-2 text-white/50 hover:text-red-400 transition-colors bg-white/5 rounded-full"
                                title="Logout"
                            >
                                <LogOut size={16} />
                            </a>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <Link
                            href="/login"
                            className="text-sm font-medium text-brand-text-secondary hover:text-brand-primary transition-colors"
                        >
                            Login
                        </Link>
                        <Link
                            href="/login"
                            className="px-4 py-2 text-sm font-bold text-brand-black bg-brand-primary rounded-full hover:bg-brand-highlight transition-colors"
                        >
                            Sign Up
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
