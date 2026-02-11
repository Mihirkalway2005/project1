"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Target, ChevronRight, BookOpen, Calendar } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

interface OnboardingFormProps {
    userEmail?: string;
}

export function OnboardingForm({ userEmail }: OnboardingFormProps) {
    const router = useRouter();

    // Mutations
    const completeOnboarding = useMutation(api.users.completeOnboarding);

    // Form State
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        subject: "",
        deadline: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (step < 2) {
            if (!formData.name.trim()) return; // Validation
            setStep(step + 1);
        } else {
            handleSubmit(e);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim()) return;

        setIsSubmitting(true);
        try {
            // Call Complete Onboarding Mutation
            // We do NOT pass userId anymore, the mutation infers it from auth session
            await completeOnboarding({
                name: formData.name,
                initialSubject: formData.subject || "General Knowledge",
                goalDate: formData.deadline || undefined,
            });

            // Set Local Flag for immediate UI updates if needed (optional)
            if (typeof window !== 'undefined') {
                localStorage.setItem("lockin_onboarded", "true");
            }

            // Redirect
            router.push("/dashboard");
        } catch (error) {
            console.error("Onboarding failed:", error);
            alert("Failed to save profile. Please try again.");
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-8"
        >
            <form onSubmit={step === 2 ? handleSubmit : handleNext} className="space-y-6">

                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                    >
                        <div>
                            <label className="block text-sm font-medium text-white/70 mb-1">What should we call you?</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className="w-full bg-brand-black border border-brand-primary/20 rounded-lg px-4 py-3 text-brand-text-primary focus:outline-none focus:border-brand-primary transition-colors"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={!formData.name.trim()}
                            className="w-full bg-brand-surface border border-white/10 text-white font-bold py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next <ChevronRight size={16} />
                        </button>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                    >
                        <div>
                            <label className="block text-sm font-medium text-white/70 mb-1">What is your main focus?</label>
                            <div className="relative">
                                <BookOpen className="absolute left-3 top-3 text-white/30" size={18} />
                                <input
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="e.g. Biology, Calculus, Bar Exam"
                                    className="w-full bg-brand-black border border-brand-primary/20 rounded-lg pl-10 pr-4 py-3 text-brand-text-primary focus:outline-none focus:border-brand-primary transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white/70 mb-1">Do you have a deadline? (Optional)</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 text-white/30" size={18} />
                                <input
                                    type="date"
                                    name="deadline"
                                    value={formData.deadline}
                                    onChange={handleChange}
                                    className="w-full bg-brand-black border border-brand-primary/20 rounded-lg pl-10 pr-4 py-3 text-brand-text-primary focus:outline-none focus:border-brand-primary transition-colors [color-scheme:dark]"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-brand-primary text-brand-black font-bold py-3 rounded-lg hover:bg-brand-secondary transition-colors flex items-center justify-center gap-2 mt-6"
                        >
                            {isSubmitting ? "Locking In..." : "Complete Setup"} <Target size={16} />
                        </button>
                    </motion.div>
                )}
            </form>

            <div className="mt-8 flex justify-center gap-2">
                <div className={`h-1.5 w-8 rounded-full transition-colors ${step >= 1 ? "bg-brand-primary" : "bg-brand-surface"}`} />
                <div className={`h-1.5 w-8 rounded-full transition-colors ${step >= 2 ? "bg-brand-primary" : "bg-brand-surface"}`} />
            </div>
        </motion.div>
    );
}
