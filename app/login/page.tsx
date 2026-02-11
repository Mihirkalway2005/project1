"use client";

import { useState } from "react";
import { Target, ArrowRight, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        email: ""
    });

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        // Save Name/Age for Onboarding
        if (typeof window !== "undefined") {
            sessionStorage.setItem("lockin_signup_temp", JSON.stringify({
                name: formData.name,
                age: formData.age
            }));
        }
        // Redirect to WorkOS with email hint
        window.location.href = `/auth/login?screen_hint=sign-up&login_hint=${encodeURIComponent(formData.email)}`;
    };

    return (
        <div className="min-h-screen text-brand-text-primary flex flex-col items-center justify-center p-6">
            <motion.div
                layout
                className="w-full max-w-md"
            >
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-6">
                        <div className="p-4 bg-brand-primary/10 rounded-2xl border border-brand-primary/20 shadow-[0_0_40px_-10px_rgba(124,107,255,0.3)]">
                            <Target className="text-brand-primary w-12 h-12" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold mb-2 tracking-tight">
                        {mode === "login" ? "Welcome Back" : "Create Account"}
                    </h1>
                    <p className="text-white/50">
                        {mode === "login" ? "Lock In to your goals today." : "Join the movement and start locking in."}
                    </p>
                </div>

                <div className="bg-brand-surface border border-brand-primary/10 p-1 rounded-2xl backdrop-blur-xl mb-6 flex">
                    <button
                        onClick={() => setMode("login")}
                        className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${mode === "login" ? "bg-brand-primary text-brand-black shadow-lg" : "text-brand-text-muted hover:text-brand-text-primary"
                            }`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setMode("signup")}
                        className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${mode === "signup" ? "bg-brand-primary text-brand-black shadow-lg" : "text-brand-text-muted hover:text-brand-text-primary"
                            }`}
                    >
                        Sign Up
                    </button>
                </div>

                <div className="bg-brand-surface border border-brand-primary/10 p-8 rounded-3xl backdrop-blur-xl overflow-hidden relative">
                    <AnimatePresence mode="wait">
                        {mode === "login" ? (
                            <motion.div
                                key="login"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-4"
                            >
                                <a
                                    href="/auth/login?screen_hint=sign-in"
                                    className="group w-full bg-brand-primary text-brand-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-highlight transition-all transform active:scale-[0.98]"
                                >
                                    Sign In with WorkOS
                                    <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-brand-black" />
                                </a>
                                <p className="text-center text-xs text-white/30">
                                    Secure login via WorkOS
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="signup"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-4"
                            >
                                <form onSubmit={handleSignup} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-brand-text-muted uppercase mb-1 ml-1">Full Name</label>
                                        <input
                                            required
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-brand-black border border-brand-primary/20 rounded-xl px-4 py-3 text-brand-text-primary focus:outline-none focus:border-brand-primary transition-colors"
                                            placeholder="Mihir Kalway"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-brand-text-muted uppercase mb-1 ml-1">Age</label>
                                        <input
                                            required
                                            type="number"
                                            value={formData.age}
                                            onChange={e => setFormData({ ...formData, age: e.target.value })}
                                            className="w-full bg-brand-black border border-brand-primary/20 rounded-xl px-4 py-3 text-brand-text-primary focus:outline-none focus:border-brand-primary transition-colors"
                                            placeholder="24"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-brand-text-muted uppercase mb-1 ml-1">Email</label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-brand-black border border-brand-primary/20 rounded-xl px-4 py-3 text-brand-text-primary focus:outline-none focus:border-brand-primary transition-colors"
                                            placeholder="mihir@example.com"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full mt-2 bg-brand-primary text-brand-black font-bold py-4 rounded-xl hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/20"
                                    >
                                        Continue via Email
                                    </button>
                                </form>

                                <div className="relative py-2">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-white/10"></div>
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase font-bold">
                                        <span className="px-2 bg-black/0 text-white/30 backdrop-blur-sm">OR</span>
                                    </div>
                                </div>

                                <a
                                    href="/auth/login?screen_hint=sign-up"
                                    className="w-full bg-white/5 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 border border-white/5 transition-all text-sm"
                                >
                                    <img src="https://authjs.dev/img/providers/google.svg" className="w-5 h-5" alt="Google" />
                                    Sign up with Google
                                </a>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}
