# LockIn.AI 🧠🔒

The AI-powered adaptive study planner that helps you actually follow through.

## 🚀 Hackathon Quick Start

1. **Install dependencies**
   ```bash
   bun install
   ```

2. **Run the app**
   ```bash
   bun dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Framer Motion
- **Backend**: Bun + Convex (Real-time DB)
- **AI**: OpenAI (or Local LLM)

## 📦 Features

- **AI Study Plan Generator**: Input subjects, get micro-tasks.
- **Adaptive Scheduling**: Miss a task? We automatically redistribute it.
- **Focus Score**: Gamified productivity tracking.
- **Demo Mode**: Works instantly with LocalStorage (no DB setup required for judging).

## 🔮 Enabling Real-time Database (Optional)

To switch from Demo Mode to Convex DB:
1. Run `bunx convex dev`
2. Update `app/planner/page.tsx` to uncomment the mutation Logic.
3. Enjoy real-time sync.

---
*Built for the 24-hour Hackathon.*
