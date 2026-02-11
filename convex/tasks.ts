import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getByPlan = query({
    args: { planId: v.id("plans") },
    handler: async (ctx: any, args: any) => {
        return await ctx.db
            .query("tasks")
            .withIndex("by_plan", (q: any) => q.eq("planId", args.planId))
            .collect();
    },
});

export const createTask = mutation({
    args: {
        planId: v.id("plans"),
        title: v.string(),
        subject: v.string(),
        durationMinutes: v.number(),
        scheduledDate: v.number(),
        difficulty: v.string(),
    },
    handler: async (ctx: any, args: any) => {
        await ctx.db.insert("tasks", {
            planId: args.planId,
            title: args.title,
            subject: args.subject,
            durationMinutes: args.durationMinutes,
            scheduledDate: args.scheduledDate,
            difficulty: args.difficulty,
            status: "pending",
            isCompleted: false,
        });
    },
});

export const toggleCompletion = mutation({
    args: { taskId: v.id("tasks"), isCompleted: v.boolean() },
    handler: async (ctx: any, args: any) => {
        await ctx.db.patch(args.taskId, {
            isCompleted: args.isCompleted,
            status: args.isCompleted ? "completed" : "pending",
        });
    },
});

export const createPlan = mutation({
    args: {
        userId: v.string(),
        title: v.string(),
        goalDate: v.number(),
        tasks: v.array(v.object({
            title: v.string(),
            subject: v.string(),
            durationMinutes: v.number(),
            scheduledDate: v.number(),
            difficulty: v.string(),
        }))
    },
    handler: async (ctx: any, args: any) => {
        const planId = await ctx.db.insert("plans", {
            userId: args.userId,
            title: args.title,
            goalDate: args.goalDate,
            createdAt: Date.now(),
        });

        for (const t of args.tasks) {
            await ctx.db.insert("tasks", {
                planId,
                title: t.title,
                subject: t.subject,
                durationMinutes: t.durationMinutes,
                scheduledDate: t.scheduledDate,
                difficulty: t.difficulty,
                status: "pending",
                isCompleted: false,
            });
        }

        return planId;
    }
});
