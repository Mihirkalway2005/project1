import { v } from "convex/values";
import { query } from "./_generated/server";

export const getFocusScore = query({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        // Formula: (completed / planned) * 100 over last 3 days
        const today = new Date();
        const threeDaysAgo = new Date(today);
        threeDaysAgo.setDate(today.getDate() - 3);
        const threeDaysAgoStr = threeDaysAgo.toISOString().split("T")[0];

        const plans = await ctx.db
            .query("studyPlans")
            .withIndex("by_user_date", (q) => q.eq("userId", args.userId))
            .filter((q) => q.gte(q.field("date"), threeDaysAgoStr))
            .collect();

        let totalPlanned = 0;
        let totalCompleted = 0;

        for (const plan of plans) {
            const tasks = await ctx.db
                .query("tasks")
                .withIndex("by_plan", (q) => q.eq("studyPlanId", plan._id))
                .collect();

            totalPlanned += tasks.length;
            totalCompleted += tasks.filter((t) => t.status === "completed").length;
        }

        if (totalPlanned === 0) return 100; // Default if nothing planned

        return Math.round((totalCompleted / totalPlanned) * 100);
    },
});

export const getSubjectStats = query({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        const subjects = await ctx.db
            .query("subjects")
            .withIndex("by_user", (q) => q.eq("userId", args.userId))
            .filter((q) => q.eq(q.field("status"), "active"))
            .collect();

        return subjects.map((s) => ({
            name: s.name,
            total: s.totalTopics,
            completed: s.completedTopics,
            color: s.color,
            progress: s.totalTopics > 0 ? Math.round((s.completedTopics / s.totalTopics) * 100) : 0,
        }));
    },
});
