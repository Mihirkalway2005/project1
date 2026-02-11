import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        email: v.string(),
        name: v.optional(v.string()),
        hasCompletedOnboarding: v.optional(v.boolean()),
    }).index("by_email", ["email"]),

    subjects: defineTable({
        userId: v.id("users"),
        name: v.string(),
        color: v.string(),
        // We'll calculate progress dynamically, but store aggregate stats for quick access
        totalTopics: v.number(),
        completedTopics: v.number(),
        status: v.union(v.literal("active"), v.literal("completed"), v.literal("archived")),
    }).index("by_user", ["userId"]),

    topics: defineTable({
        subjectId: v.id("subjects"),
        name: v.string(),
        difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
        priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
        weight: v.number(), // priority * difficulty score
        status: v.union(v.literal("pending"), v.literal("completed")),
    }).index("by_subject", ["subjectId"]),

    studyPlans: defineTable({
        userId: v.id("users"),
        date: v.string(), // YYYY-MM-DD
        totalMinutesPlanned: v.number(),
        totalMinutesActual: v.number(),
        dayStatus: v.union(v.literal("on_track"), v.literal("behind"), v.literal("ahead"), v.literal("rest_day")),
    }).index("by_user_date", ["userId", "date"]),

    tasks: defineTable({
        userId: v.id("users"), // Denormalized for easy queries
        studyPlanId: v.id("studyPlans"),
        subjectId: v.id("subjects"),
        topicId: v.id("topics"),
        title: v.string(),
        taskType: v.union(v.literal("learning"), v.literal("practice"), v.literal("revision")),
        priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
        difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
        status: v.union(v.literal("pending"), v.literal("completed"), v.literal("skipped")),
        plannedDuration: v.number(), // minutes
        actualDuration: v.number(), // minutes
        order: v.number(), // Ordering for the day
    })
        .index("by_plan", ["studyPlanId"])
        .index("by_user_status", ["userId", "status"])
        .index("by_user_date", ["userId", "studyPlanId"]) // Composite index might need date on task or join
});
