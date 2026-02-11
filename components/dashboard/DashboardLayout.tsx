import { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";

export function DashboardLayout({ children, user }: { children: ReactNode; user?: any }) {
    return (
        <div className="min-h-screen bg-brand-black text-brand-text-primary selection:bg-brand-primary/30">
            <div className="fixed inset-x-0 top-0 z-50">
                <Navbar user={user} />
            </div>
            <main className="container mx-auto px-4 pt-32 pb-12 space-y-8">
                {children}
            </main>
        </div>
    );
}
