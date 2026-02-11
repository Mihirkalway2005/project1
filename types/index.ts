export interface Task {
    id: string;
    title: string;
    subject: string;
    description?: string;
    durationMinutes: number;
    isCompleted: boolean;
    scheduledDate: number; // Unix timestamp
    status: "pending" | "completed" | "missed";
    difficulty: "easy" | "medium" | "hard";
}

export interface Plan {
    id: string;
    subjects: string[];
    tasks: Task[];
    createdAt: number;
    daysUntilDeadline?: number;
    targetHours?: number; // Added for edit modal
}

export interface UserStats {
    streakDays: number;
    totalFocusMinutes: number;
    completionRate: number;
    focusScore: number;
}

export interface SubjectInput {
    name: string;
    topics: string[];
    confidence: number; // 1-10
}
