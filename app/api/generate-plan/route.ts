import { NextResponse } from "next/server";
import { generatePlanAI } from "@/lib/ai";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { subjects, topics, hoursPerDay, daysUntilDeadline } = body;
        const plan = await generatePlanAI(subjects, topics, hoursPerDay, daysUntilDeadline);
        return NextResponse.json({ tasks: plan });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to generate plan" }, { status: 500 });
    }
}
