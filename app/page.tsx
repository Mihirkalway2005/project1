import { Comparisons } from "@/components/landing/Comparisons";
import { Contact } from "@/components/landing/Contact";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { InfographicDeck } from "@/components/landing/InfographicDeck";
import { AutoCyclingSubtext } from "@/components/landing/AutoCyclingSubtext";

export default function Home() {
  return (
    <>
      {/* Navbar overlay */}
      <div className="fixed inset-x-0 top-0 z-50">
        <Navbar />
      </div>

      <div className="relative w-full">
        {/* HERO SECTION */}
        <section className="flex flex-col items-center justify-start min-h-screen px-4 text-center pt-40">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-xs font-medium border rounded-full bg-brand-surface border-brand-primary/20 text-brand-highlight backdrop-blur-md">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full opacity-75 rounded-full animate-ping bg-brand-primary"></span>
              <span className="relative inline-flex w-2 h-2 rounded-full bg-brand-primary"></span>
            </span>
            v1.0 is live
          </div>

          <h1 className="mb-6 text-6xl font-bold tracking-tighter text-white md:text-8xl">
            Focus like <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-highlight to-brand-secondary">never before.</span>
          </h1>

          {/* Auto-Cycling Subtext */}
          <AutoCyclingSubtext />

          <div className="flex flex-col gap-4 md:flex-row">
            <Link
              href="/login"
              className="px-8 py-4 bg-brand-primary text-brand-black font-bold rounded-full text-lg hover:bg-brand-highlight hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_40px_-10px_rgba(124,107,255,0.3)]"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* INFOGRAPHIC CARDS */}
          <InfographicDeck />
        </section>



        {/* COMPARISON */}
        <Comparisons />


        {/* CONTACT */}
        <Contact />

        {/* FOOTER */}
        <footer className="relative z-10 py-12 text-sm text-center border-t text-white/20 border-white/5">
          <p>&copy; 2024 LockIn.AI. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}
