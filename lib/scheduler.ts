import { Task } from "@/types";

export function redistributeTasks(tasks: Task[], startHour: number = 9, endHour: number = 17): Task[] {
    // 1. Get all incomplete tasks
    const pending = tasks.filter(t => !t.isCompleted);
    const completed = tasks.filter(t => t.isCompleted);

    // 2. Sort by priority/difficulty
    const complexityWeight = { hard: 3, medium: 2, easy: 1 };
    pending.sort((a, b) => complexityWeight[b.difficulty] - complexityWeight[a.difficulty]);

    // 3. Simple greedy reallocation starting from "Tomorrow" (or next available slot)
    // For MVP, we just bump missed tasks to the next day, maintaining order

    let currentDayOffset = 0;
    let minutesUsedInDay = 0;
    const minutesPerDay = (endHour - startHour) * 60;

    const remapped = pending.map(task => {
        if (minutesUsedInDay + task.durationMinutes > minutesPerDay) {
            currentDayOffset++;
            minutesUsedInDay = 0;
        }

        // Set new date: Today + offset
        const newDate = new Date();
        newDate.setDate(newDate.getDate() + currentDayOffset);
        newDate.setHours(startHour, 0, 0, 0); // Start of day
        // Add minutes used (simplistic linear time)
        newDate.setMinutes(minutesUsedInDay);

        minutesUsedInDay += task.durationMinutes;

        return {
            ...task,
            scheduledDate: newDate.getTime(),
            status: 'pending' as const
        };
    });

    return [...completed, ...remapped];
}
