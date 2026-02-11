import { v } from "convex/values";
import { mutation, query, action } from "./_generated/server";
import { api } from "./_generated/api";

// --- Helpers ---
const MILLIS_PER_DAY = 24 * 60 * 60 * 1000;

function getTodayStr() {
    return new Date().toISOString().split("T")[0];
}

// --- Mutations & Queries ---

export const createSubject = mutation({
    args: {
        name: v.string(),
        color: v.string(),
        userId: v.id("users"),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("subjects", {
            userId: args.userId,
            name: args.name,
            color: args.color,
            totalTopics: 0,
            completedTopics: 0,
            status: "active",
        });
    },
});

export const addTopic = mutation({
    args: {
        subjectId: v.id("subjects"),
        name: v.string(),
        difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
        priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    },
    handler: async (ctx, args) => {
        const weight =
            (args.priority === "high" ? 3 : args.priority === "medium" ? 2 : 1) *
            (args.difficulty === "hard" ? 3 : args.difficulty === "medium" ? 2 : 1);

        const topicId = await ctx.db.insert("topics", {
            subjectId: args.subjectId,
            name: args.name,
            difficulty: args.difficulty,
            priority: args.priority,
            weight,
            status: "pending",
        });

        // Update subject stats
        const subject = await ctx.db.get(args.subjectId);
        if (subject) {
            await ctx.db.patch(args.subjectId, {
                totalTopics: subject.totalTopics + 1,
            });
        }
        return topicId;
    },
});

export const generateStudyPlanAction = action({
    args: {
        userId: v.id("users"),
        subjectId: v.id("subjects"),
        topicIds: v.array(v.id("topics")),
        daysAvailable: v.number(),
        dailyMinutes: v.number(),
    },
    handler: async (ctx, args) => {
        // 1. Fetch topics to schedule (we need to do this via internal mutation/query or specific API call if passing IDs)
        // For simplicity in this 'stub', we'll assume the client calls a mutation to generate the plan structure directly.
        // However, since this is an ACTION, we should call a mutation to actually write to DB.
        // Let's defer the "AI" part and implement a deterministic "distribute" mutation for now.

        await ctx.runMutation(api.studyPlan.generateDeterministicPlan, {
            userId: args.userId,
            subjectId: args.subjectId,
            topicIds: args.topicIds,
            daysAvailable: args.daysAvailable,
            dailyMinutes: args.dailyMinutes,
        });
    },
});

export const generateDeterministicPlan = mutation({
    args: {
        userId: v.id("users"),
        subjectId: v.id("subjects"),
        topicIds: v.array(v.id("topics")),
        daysAvailable: v.number(),
        dailyMinutes: v.number(),
    },
    handler: async (ctx, args) => {
        const today = new Date();

        // Fetch all topics
        const topics = [];
        for (const tid of args.topicIds) {
            const t = await ctx.db.get(tid);
            if (t) topics.push(t);
        }

        // Sort by weight desc
        topics.sort((a, b) => b.weight - a.weight);

        // Simple distribution: round robin with limits
        let currentDayIdx = 0;

        for (const topic of topics) {
            const planDate = new Date(today.getTime() + currentDayIdx * MILLIS_PER_DAY).toISOString().split('T')[0];

            // Find or create plan for this day
            const existingPlan = await ctx.db
                .query("studyPlans")
                .withIndex("by_user_date", (q) => q.eq("userId", args.userId).eq("date", planDate))
                .first();

            let planId = existingPlan?._id;
            let currentMinutes = existingPlan?.totalMinutesPlanned || 0;

            if (!existingPlan) {
                planId = await ctx.db.insert("studyPlans", {
                    userId: args.userId,
                    date: planDate,
                    totalMinutesPlanned: 0,
                    totalMinutesActual: 0,
                    dayStatus: "on_track",
                });
            }

            // Add Learning Task
            await ctx.db.insert("tasks", {
                userId: args.userId,
                studyPlanId: planId!,
                subjectId: args.subjectId,
                topicId: topic._id,
                title: `Learn ${topic.name}`,
                taskType: "learning",
                priority: topic.priority,
                difficulty: topic.difficulty,
                status: "pending",
                plannedDuration: 45, // default
                actualDuration: 0,
                order: 1,
            });

            // Add Practice Task
            await ctx.db.insert("tasks", {
                userId: args.userId,
                studyPlanId: planId!,
                subjectId: args.subjectId,
                topicId: topic._id,
                title: `Practice ${topic.name}`,
                taskType: "practice",
                priority: topic.priority,
                difficulty: topic.difficulty,
                status: "pending",
                plannedDuration: 30, // default
                actualDuration: 0,
                order: 2,
            });

            // Update plan total minutes
            await ctx.db.patch(planId!, {
                totalMinutesPlanned: currentMinutes + 75,
            });

            // Move to next day if full (simple heuristic: > 80% of daily minutes)
            if (currentMinutes + 75 > args.dailyMinutes) {
                currentDayIdx++;
            }
            // Also cycle days to spread load if we have many topics
            if (currentDayIdx >= args.daysAvailable) {
                currentDayIdx = 0; // fallback to wrapping
            }
        }
    }
});

export const getTodaysMissions = query({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        const today = getTodayStr();

        const plan = await ctx.db
            .query("studyPlans")
            .withIndex("by_user_date", (q) => q.eq("userId", args.userId).eq("date", today))
            .first();

        if (!plan) return [];

        const tasks = await ctx.db
            .query("tasks")
            .withIndex("by_plan", (q) => q.eq("studyPlanId", plan._id))
            .collect();

        // Filter: only pending or skipped (show skipped to allow retry)
        // Actually, requirement says "status != done"
        const pendingTasks = tasks.filter((t) => t.status !== "completed");

        // Sort: High priority first, then Hard difficulty
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        const difficultyOrder = { hard: 3, medium: 2, easy: 1 };

        return pendingTasks.sort((a, b) => {
            const pDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
            if (pDiff !== 0) return pDiff;
            return difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty];
        });
    },
});

export const completeTask = mutation({
    args: { taskId: v.id("tasks") },
    handler: async (ctx, args) => {
        const task = await ctx.db.get(args.taskId);
        if (!task) return;

        await ctx.db.patch(args.taskId, {
            status: "completed",
            actualDuration: task.plannedDuration, // simplify for now
        });

        // Update Topic Status if all tasks for this topic are done? 
        // For now, let's just update the Plan stats
        const plan = await ctx.db.get(task.studyPlanId);
        if (plan) {
            await ctx.db.patch(plan._id, {
                totalMinutesActual: plan.totalMinutesActual + task.plannedDuration,
            });
            // Update subject stats
            const subject = await ctx.db.get(task.subjectId);
            if (subject && task.taskType === "practice") {
                // rough heuristic: if practice is done, topic is 'completed' logic could be here
                // keeping it simple for MVP
            }
        }
    },
});

export const autoRedistribute = mutation({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        const todayStr = getTodayStr();

        // 1. Find all overdue tasks (date < today, status != completed)
        const allPlans = await ctx.db
            .query("studyPlans")
            .withIndex("by_user_date", (q) => q.eq("userId", args.userId))
            .collect();

        // Sort plans by date
        allPlans.sort((a, b) => a.date.localeCompare(b.date));

        const overdueTasks = [];
        const futurePlans = [];

        for (const p of allPlans) {
            if (p.date < todayStr) {
                const tasks = await ctx.db
                    .query("tasks")
                    .withIndex("by_plan", (q) => q.eq("studyPlanId", p._id))
                    .collect();

                for (const t of tasks) {
                    if (t.status !== "completed" && t.status !== "skipped") {
                        overdueTasks.push(t);
                        // Mark old task as skipped
                        await ctx.db.patch(t._id, { status: "skipped" });
                    }
                }
            } else if (p.date >= todayStr) {
                futurePlans.push(p);
            }
        }

        if (overdueTasks.length === 0) return { redistributed: 0 };

        // 2. Redistribute overdue tasks to future days
        // Sort overdue by priority/difficulty
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        overdueTasks.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);

        let planIdx = 0;

        for (const task of overdueTasks) {
            let placed = false;
            while (!placed && planIdx < futurePlans.length) {
                const plan = futurePlans[planIdx];
                const DAILY_LIMIT = 240; // 4 hours

                if (plan.totalMinutesPlanned + task.plannedDuration <= DAILY_LIMIT) {
                    await ctx.db.insert("tasks", {
                        userId: args.userId,
                        studyPlanId: plan._id,
                        subjectId: task.subjectId,
                        topicId: task.topicId,
                        title: task.title,
                        taskType: task.taskType,
                        priority: task.priority,
                        difficulty: task.difficulty,
                        status: "pending",
                        plannedDuration: task.plannedDuration,
                        actualDuration: 0,
                        order: 99,
                    });

                    await ctx.db.patch(plan._id, {
                        totalMinutesPlanned: plan.totalMinutesPlanned + task.plannedDuration
                    });

                    placed = true;
                } else {
                    planIdx++;
                }
            }

            if (!placed && futurePlans.length > 0) {
                const lastPlan = futurePlans[futurePlans.length - 1];
                await ctx.db.insert("tasks", {
                    userId: args.userId,
                    studyPlanId: lastPlan._id,
                    subjectId: task.subjectId,
                    topicId: task.topicId,
                    title: task.title,
                    taskType: task.taskType,
                    priority: task.priority,
                    difficulty: task.difficulty,
                    status: "pending",
                    plannedDuration: task.plannedDuration,
                    actualDuration: 0,
                    order: 99,
                });
            }
        }

        return { redistributed: overdueTasks.length };
    },
});
