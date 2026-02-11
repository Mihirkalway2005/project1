"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, ArrowRight, Loader2 } from "lucide-react";

interface StudyFormData {
    subjects: string[];
    topics: string;
    hoursPerDay: number;
    daysUntilDeadline: number;
}

interface StudyFormProps {
    onSubmit: (data: StudyFormData) => Promise<void>;
    isLoading: boolean;
}

export function StudyForm({ onSubmit, isLoading }: StudyFormProps) {
    const [subjects, setSubjects] = useState<string[]>([""]);
    const [topics, setTopics] = useState("");
    const [hoursPerDay, setHoursPerDay] = useState(4);
    const [daysUntilDeadline, setDaysUntilDeadline] = useState(7);

    const addSubject = () => setSubjects([...subjects, ""]);
    const updateSubject = (idx: number, val: string) => {
        const newSubjects = [...subjects];
        newSubjects[idx] = val;
        setSubjects(newSubjects);
    };
    const removeSubject = (idx: number) => {
        setSubjects(subjects.filter((_, i) => i !== idx));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            subjects: subjects.filter((s) => s.trim().length > 0),
            topics,
            hoursPerDay,
            daysUntilDeadline,
        });
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-lg mx-auto p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
            onSubmit={handleSubmit}
        >
            <h2 className="text-2xl font-bold text-white mb-6">Create Your Battle Plan</h2>

            <div className="space-y-4 mb-6">
                <label className="block text-sm font-medium text-white/70">Subjects</label>
                {subjects.map((subject, idx) => (
                    <div key={idx} className="flex gap-2">
                        <input
                            type="text"
                            value={subject}
                            onChange={(e) => updateSubject(idx, e.target.value)}
                            placeholder="e.g. Calculus II"
                            className="flex-1 bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            required
                        />
                        {subjects.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeSubject(idx)}
                                className="p-2 text-white/50 hover:text-red-400 transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        )}
                    </div>
                ))}
                <button
                    type="button"
                    onClick={addSubject}
                    className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                    <Plus size={14} /> Add Subject
                </button>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-medium text-white/70 mb-2">Specific Topics (Comma separated)</label>
                <textarea
                    value={topics}
                    onChange={(e) => setTopics(e.target.value)}
                    placeholder="e.g. Integration, Series, Limits..."
                    className="w-full h-24 bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Hours / Day</label>
                    <input
                        type="number"
                        min="1"
                        max="16"
                        value={hoursPerDay}
                        onChange={(e) => setHoursPerDay(Number(e.target.value))}
                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Days to Deadline</label>
                    <input
                        type="number"
                        min="1"
                        value={daysUntilDeadline}
                        onChange={(e) => setDaysUntilDeadline(Number(e.target.value))}
                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
                {isLoading ? (
                    <>
                        <Loader2 className="animate-spin" /> Generating Plan...
                    </>
                ) : (
                    <>
                        Generate Plan <ArrowRight size={18} />
                    </>
                )}
            </button>
        </motion.form>
    );
}
