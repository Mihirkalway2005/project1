export function calculateFocusScore(
    completedTasks: number,
    totalTasks: number,
    streakDays: number,
    avgSessionDuration: number // minutes
): number {
    if (totalTasks === 0) return 50; // default starting score

    const completionRate = completedTasks / totalTasks;
    const consistencyBonus = Math.min(streakDays * 2, 20); // max 20 pts from streak
    const focusBonus = Math.min(avgSessionDuration / 2, 10); // max 10 pts for long sessions

    const score = (completionRate * 70) + consistencyBonus + focusBonus;

    return Math.min(Math.max(Math.round(score), 0), 100);
}

export function getMotivationalMessage(score: number): string {
    if (score >= 90) return "🔥 You're absolutely locked in! Unstoppable.";
    if (score >= 75) return "💪 Strong momentum. Keep pushing.";
    if (score >= 50) return "👍 Good steady progress. Let's aim higher.";
    return "⚠️ Needs more focus. Reset and start small.";
}
