"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Save, AlertTriangle, Calendar, Clock } from "lucide-react";
import { Plan } from "@/types";

interface EditSubjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    plan: Plan;
    onSave: (updatedPlan: Plan) => void;
    onDelete: (planId: string) => void;
}

export function EditSubjectModal({ isOpen, onClose, plan, onSave, onDelete }: EditSubjectModalProps) {
    const [title, setTitle] = useState(plan.subjects.join(", "));
    const [daysUntilDeadline, setDaysUntilDeadline] = useState(plan.daysUntilDeadline || 7);
    const [confirmDelete, setConfirmDelete] = useState(false);

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setTitle(plan.subjects.join(", "));
            setDaysUntilDeadline(plan.daysUntilDeadline || 7);
            setConfirmDelete(false);
        }
    }, [isOpen, plan]);

    const handleSave = () => {
        const updatedSubjects = title.split(",").map(s => s.trim()).filter(s => s.length > 0);

        onSave({
            ...plan,
            subjects: updatedSubjects.length > 0 ? updatedSubjects : ["Untitled"],
            daysUntilDeadline: Number(daysUntilDeadline)
        });
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
                    >
                        <div className="bg-[#0A0A0A] border border-white/10 w-full max-w-md rounded-2xl p-6 shadow-2xl pointer-events-auto overflow-hidden relative">
                            {/* Decorative Glow */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-violet via-brand-indigo to-brand-blue" />

                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-white">Edit Subject</h2>
                                <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="space-y-4">
                                {/* Subject Name Input */}
                                <div className="space-y-1.5">
                                    <label className="text-xs text-white/50 uppercase tracking-wider font-semibold">
                                        Subject Name
                                    </label>
                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/20 focus:outline-none focus:border-brand-violet/50 focus:ring-1 focus:ring-brand-violet/50 transition-all"
                                        placeholder="e.g. Physics, History"
                                    />
                                    <p className="text-[10px] text-white/30">Separate multiple subjects with commas.</p>
                                </div>

                                {/* Deadline Input */}
                                <div className="space-y-1.5">
                                    <label className="text-xs text-white/50 uppercase tracking-wider font-semibold">
                                        Days Until Deadline
                                    </label>
                                    <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5">
                                        <Calendar size={16} className="text-white/40" />
                                        <input
                                            type="number"
                                            min="1"
                                            max="365"
                                            value={daysUntilDeadline}
                                            onChange={(e) => setDaysUntilDeadline(Number(e.target.value))}
                                            className="w-full bg-transparent border-none text-white focus:outline-none"
                                        />
                                        <span className="text-sm text-white/40">days</span>
                                    </div>
                                </div>

                                {/* TODO: Total Planned Hours could go here if we add that field to Plan */}
                            </div>

                            <div className="mt-8 flex items-center justify-between gap-4">
                                {confirmDelete ? (
                                    <div className="flex-1 flex items-center gap-2">
                                        <button
                                            onClick={() => setConfirmDelete(false)}
                                            className="px-4 py-2.5 rounded-lg bg-white/5 text-white/60 text-sm hover:text-white hover:bg-white/10 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={() => onDelete(plan.id)}
                                            className="flex-1 px-4 py-2.5 rounded-lg bg-red-500/20 text-red-200 text-sm border border-red-500/30 hover:bg-red-500/30 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <Trash2 size={14} /> Confirm
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => setConfirmDelete(true)}
                                        className="px-4 py-2.5 rounded-lg text-red-400 bg-red-500/5 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                )}

                                {!confirmDelete && (
                                    <button
                                        onClick={handleSave}
                                        className="flex-1 px-6 py-2.5 rounded-lg bg-white text-black font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                    >
                                        <Save size={16} /> Save Changes
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
