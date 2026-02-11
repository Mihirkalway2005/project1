import { Task } from "@/types";

export interface SubjectStats {
    subject: string;
    total: number;
    completed: number;
    percentage: number;
    remainingMinutes: number;
}

export interface PacingStats {
    status: "ahead" | "on_track" | "behind" | "critical";
    daysRemaining: number;
    dailyMinutesNeeded: number;
    projectedCompletionDate: number;
}

export function calculateSubjectProgress(tasks: Task[]): SubjectStats[] {
    const map = new Map<string, SubjectStats>();

    tasks.forEach((t) => {
        if (!map.has(t.subject)) {
            map.set(t.subject, {
                subject: t.subject,
                total: 0,
                completed: 0,
                percentage: 0,
                remainingMinutes: 0,
            });
        }

        const stats = map.get(t.subject)!;
        stats.total++;
        if (t.isCompleted) {
            stats.completed++;
        } else {
            stats.remainingMinutes += t.durationMinutes;
        }
    });

    return Array.from(map.values()).map((s) => ({
        ...s,
        percentage: s.total === 0 ? 0 : Math.round((s.completed / s.total) * 100),
    }));
}

export function calculatePacing(
    tasks: Task[],
    goalDate: number, // Unix timestamp
    dailyAvailableMinutes: number = 240 // Default 4 hours
): PacingStats {
    const now = Date.now();
    const remainingTasks = tasks.filter((t) => !t.isCompleted);
    const totalRemainingMinutes = remainingTasks.reduce((acc, t) => acc + t.durationMinutes, 0);

    // Calculate days remaining (inclusive of today)
    const msPerDay = 86400000;
    const daysRemaining = Math.max(1, Math.ceil((goalDate - now) / msPerDay));

    // Calculate how many minutes per day are needed to finish on time
    const dailyMinutesNeeded = Math.round(totalRemainingMinutes / daysRemaining);

    // Projected completion date at current pace (assuming full daily utilization)
    // This is a rough estimate: (Left / DailyAvailable) = Days needed
    const daysNeededAtAvailablePace = totalRemainingMinutes / dailyAvailableMinutes;
    const projectedCompletionDate = now + (daysNeededAtAvailablePace * msPerDay);

    let status: PacingStats["status"] = "on_track";

    // Simple heuristic for status
    if (dailyMinutesNeeded > dailyAvailableMinutes * 1.5) {
        status = "critical"; // Impossible load
    } else if (dailyMinutesNeeded > dailyAvailableMinutes) {
        status = "behind"; // Need to crunch
    } else if (dailyMinutesNeeded < dailyAvailableMinutes * 0.7) {
        status = "ahead"; // Chilling
    }

    return {
        status,
        daysRemaining,
        dailyMinutesNeeded,
        projectedCompletionDate
    };
}
