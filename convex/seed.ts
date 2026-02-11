import { mutation } from "./_generated/server";

export const seed = mutation({
    args: {},
    handler: async (ctx) => {
        // 1. Create a test user if not exists (or just use a hardcoded one for now, but better to return ID)
        const userEmail = "test@lockin.ai";
        let user = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", userEmail))
            .first();

        if (!user) {
            const userId = await ctx.db.insert("users", {
                email: userEmail,
                name: "Test Student",
                hasCompletedOnboarding: true,
            });
            user = await ctx.db.get(userId);
        }

        if (!user) throw new Error("Failed to create user");

        // 2. Create Subjects
        const mathId = await ctx.db.insert("subjects", {
            userId: user._id,
            name: "Advanced Calculus",
            color: "#3b82f6", // blue
            totalTopics: 3,
            completedTopics: 0,
            status: "active",
        });

        const physicsId = await ctx.db.insert("subjects", {
            userId: user._id,
            name: "Quantum Mechanics",
            color: "#8b5cf6", // purple
            totalTopics: 2,
            completedTopics: 0,
            status: "active",
        });

        // 3. Create Topics
        // Math Topics
        const limitId = await ctx.db.insert("topics", {
            subjectId: mathId,
            name: "Limits & Continuity",
            difficulty: "medium",
            priority: "high",
            weight: 6, // 2 * 3
            status: "pending",
        });

        const derivId = await ctx.db.insert("topics", {
            subjectId: mathId,
            name: "Derivatives",
            difficulty: "hard",
            priority: "high",
            weight: 9, // 3 * 3
            status: "pending",
        });

        // Physics Topics
        const waveId = await ctx.db.insert("topics", {
            subjectId: physicsId,
            name: "Wave Functions",
            difficulty: "hard",
            priority: "medium",
            weight: 6,
            status: "pending",
        });

        // 4. Generate Plan for Today (manually to ensure we see data)
        const today = new Date().toISOString().split("T")[0];

        // Check if plan exists
        let plan = await ctx.db
            .query("studyPlans")
            .withIndex("by_user_date", (q) => q.eq("userId", user!._id).eq("date", today))
            .first();

        if (!plan) {
            const planId = await ctx.db.insert("studyPlans", {
                userId: user._id,
                date: today,
                totalMinutesPlanned: 0,
                totalMinutesActual: 0,
                dayStatus: "on_track",
            });
            plan = await ctx.db.get(planId);
        }

        // Add tasks
        await ctx.db.insert("tasks", {
            userId: user._id,
            studyPlanId: plan!._id,
            subjectId: mathId,
            topicId: derivId,
            title: "Master Chain Rule",
            taskType: "learning",
            priority: "high",
            difficulty: "hard",
            status: "pending",
            plannedDuration: 60,
            actualDuration: 0,
            order: 1,
        });

        await ctx.db.insert("tasks", {
            userId: user._id,
            studyPlanId: plan!._id,
            subjectId: physicsId,
            topicId: waveId,
            title: "Schrodinger Equation Practice",
            taskType: "practice",
            priority: "medium",
            difficulty: "hard",
            status: "pending",
            plannedDuration: 45,
            actualDuration: 0,
            order: 2,
        });

        return "Seeding Complete";
    },
});
