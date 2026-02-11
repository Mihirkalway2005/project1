import { Task } from "@/types";

const MOCK_PLAN = [
    { title: "Review React Hooks", subject: "Frontend", duration: 45, difficulty: "medium" },
    { title: "Next.js App Router Basics", subject: "Frontend", duration: 60, difficulty: "hard" },
    { title: "Tailwind CSS Utility Classes", subject: "Styling", duration: 30, difficulty: "easy" },
    { title: "Framer Motion Gestures", subject: "Animations", duration: 45, difficulty: "medium" },
    { title: "Convex Database Schema", subject: "Backend", duration: 60, difficulty: "hard" },
];

export async function generatePlanAI(
    subjects: string[],
    topics: string,
    hoursPerDay: number,
    daysUntilDeadline: number
): Promise<Partial<Task>[]> {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
        console.warn("No OpenAI API Key found. Returning mock plan.");
        // Generate a pseudo-random plan based on inputs for demo variety
        return MOCK_PLAN.map((task, i) => ({
            ...task,
            subject: subjects[i % subjects.length] || task.subject,
            scheduledDate: Date.now() + (Math.floor(i / (hoursPerDay / 1)) * 86400000), // simplistic distribution
        })) as Partial<Task>[];
    }

    try {
        const prompt = `
      Act as an expert study planner.
      I have these subjects: ${subjects.join(", ")}.
      Specific topics: ${topics}.
      I have ${daysUntilDeadline} days and can study ${hoursPerDay} hours/day.
      Break this down into micro-tasks (30-60 mins).
      Return valid JSON array of objects with keys: title, subject, durationMinutes, difficulty (easy/medium/hard).
      Do not output markdown code blocks, just raw JSON.
    `;

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: "gpt-4-turbo-preview",
                messages: [{ role: "system", content: "You are a helpful study planning assistant." }, { role: "user", content: prompt }],
                temperature: 0.7,
            }),
        });

        const data = await response.json();
        const content = data.choices[0].message.content;
        return JSON.parse(content.replace(/```json|```/g, ""));
    } catch (error) {
        console.error("AI Generation failed:", error);
        return MOCK_PLAN as Partial<Task>[];
    }
}
