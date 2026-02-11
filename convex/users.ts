import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/* ======================================================
   MUTATION: Ensure current user exists (WRITE ALLOWED)
   ====================================================== */
export const ensureCurrentUser = mutation({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity || !identity.email) {
            return null;
        }

        // Check if user already exists
        const existingUser = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", identity.email!))
            .first();

        if (existingUser) {
            return existingUser;
        }

        // Create user if not exists
        const newUserId = await ctx.db.insert("users", {
            email: identity.email!,
            name: identity.name || "",
            hasCompletedOnboarding: false,
        });

        // Return the full user document
        return await ctx.db.get(newUserId);
    },
});

/* ======================================================
   QUERY: Get current user (READ ONLY)
   ====================================================== */
export const getCurrentUser = query({
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity || !identity.email) return null;

        const user = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", identity.email!))
            .first();

        return user ?? null;
    },
});

/* ======================================================
   MUTATION: Complete Onboarding
   ====================================================== */
export const completeOnboarding = mutation({
    args: {
        name: v.string(),
        initialSubject: v.optional(v.string()), // Keeping optional for now to not break if form passes it
        goalDate: v.optional(v.string()), // Keeping optional
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity || !identity.email) throw new Error("Unauthorized");

        const user = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", identity.email!))
            .first();

        if (!user) throw new Error("User not found");

        // 1. Update User Profile
        await ctx.db.patch(user._id, {
            name: args.name,
            hasCompletedOnboarding: true,
        });

        // 2. Create Initial Data (Strict requirement: Dashboard must load normally)
        // We initialize with defaults if not provided, to ensure dashboard data exists.
        const subjectName = args.initialSubject || "General Knowledge";

        const subjectId = await ctx.db.insert("subjects", {
            userId: user._id,
            name: subjectName,
            color: "#3b82f6",
            totalTopics: 1,
            completedTopics: 0,
            status: "active",
        });

        const topicId = await ctx.db.insert("topics", {
            subjectId,
            name: "Getting Started",
            difficulty: "easy",
            priority: "high",
            weight: 10,
            status: "pending",
        });

        const today = new Date().toISOString().split("T")[0];
        const planId = await ctx.db.insert("studyPlans", {
            userId: user._id,
            date: today,
            totalMinutesPlanned: 30,
            totalMinutesActual: 0,
            dayStatus: "on_track",
        });

        await ctx.db.insert("tasks", {
            userId: user._id,
            studyPlanId: planId,
            subjectId,
            topicId,
            title: `Start learning ${subjectName}`,
            taskType: "learning",
            priority: "high",
            difficulty: "easy",
            status: "pending",
            plannedDuration: 30,
            actualDuration: 0,
            order: 1,
        });

        // Return updated user (Requirement)
        return await ctx.db.get(user._id);
    },
});
