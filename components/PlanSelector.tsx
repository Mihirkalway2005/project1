"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target } from "lucide-react";
import { Plan } from "@/types";
import { SubjectCard } from "./dashboard/SubjectCard";
import { SubjectDetailsPanel } from "./dashboard/SubjectDetailsPanel";
import { EditSubjectModal } from "./dashboard/EditSubjectModal";

interface PlanSelectorProps {
    plans: Plan[];
    onSelect: (planId: string) => void;
    onNew: () => void;
    onUpdatePlan?: (plan: Plan) => void;
    onDeletePlan?: (planId: string) => void;
}

export function PlanSelector({ plans, onSelect, onNew, onUpdatePlan, onDeletePlan }: PlanSelectorProps) {
    const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
    const [hoveredPlanId, setHoveredPlanId] = useState<string | null>(null);

    return (
        <div className="min-h-screen text-brand-text-primary p-10 pt-24 bg-[url('/grid.svg')] flex flex-col items-center justify-start">
            <div className="max-w-5xl w-full space-y-8">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-text-primary via-brand-highlight to-brand-secondary">
                        Your Battle Stations
                    </h1>
                    <p className="text-brand-text-muted text-lg">Select a mission to lock in.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-0">
                    <AnimatePresence>
                        {plans.map((plan, index) => {
                            // Calculate Position
                            const isRightColumn = (index + 1) % 3 === 0;
                            const overlayPosition = isRightColumn ? "left" : "right";

                            // Calculate Stats
                            const totalMinutes = plan.tasks.reduce((acc, t) => acc + t.durationMinutes, 0);
                            const completedMinutes = plan.tasks.reduce((acc, t) => t.isCompleted ? acc + t.durationMinutes : 0, 0);
                            const totalHours = Math.round(totalMinutes / 60 * 10) / 10;
                            const completedHours = Math.round(completedMinutes / 60 * 10) / 10;
                            const remainingHours = Math.round((totalMinutes - completedMinutes) / 60 * 10) / 10;
                            const percentage = totalMinutes > 0 ? Math.round((completedMinutes / totalMinutes) * 100) : 0;

                            const stats = { totalHours, completedHours, remainingHours, percentage };
                            const isActive = hoveredPlanId === plan.id;

                            return (
                                <div key={plan.id} className="relative z-0 group" style={{ zIndex: isActive ? 50 : 0 }}>
                                    <SubjectCard
                                        plan={plan}
                                        isDimmed={hoveredPlanId !== null && !isActive}
                                        onSelect={onSelect}
                                        onEdit={(p) => setEditingPlan(p)}
                                        onHover={(id) => setHoveredPlanId(id)}
                                        onLeave={() => setHoveredPlanId(null)}
                                    />

                                    <AnimatePresence>
                                        {isActive && (
                                            <SubjectDetailsPanel
                                                plan={plan}
                                                stats={stats}
                                                onEnterDashboard={() => onSelect(plan.id)}
                                                position={overlayPosition}
                                            />
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </AnimatePresence>

                    {/* New Plan Card */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        onClick={onNew}
                        className="group relative border border-dashed border-brand-primary/20 rounded-xl p-6 flex flex-col items-center justify-center gap-4 text-brand-text-muted hover:text-brand-text-primary hover:border-brand-primary/40 transition-all h-full min-h-[220px]"
                    >
                        <div className="p-4 rounded-full bg-brand-surface group-hover:bg-brand-primary/10 transition-colors">
                            <Target size={32} />
                        </div>
                        <span className="font-medium">Create New Plan</span>
                    </motion.button>
                </div>
            </div>

            {/* Edit Modal */}
            {editingPlan && onUpdatePlan && onDeletePlan && (
                <EditSubjectModal
                    isOpen={!!editingPlan}
                    onClose={() => setEditingPlan(null)}
                    plan={editingPlan}
                    onSave={(updated) => {
                        onUpdatePlan(updated);
                        setEditingPlan(null); // Close on save
                    }}
                    onDelete={(id) => {
                        onDeletePlan(id);
                        setEditingPlan(null); // Close on delete
                    }}
                />
            )}
        </div>
    );
}
