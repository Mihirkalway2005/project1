import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { GlobalBackground } from "@/components/GlobalBackground";
import ConvexClientProvider from "@/components/ConvexClientProvider";
import { Navbar } from "@/components/Navbar";
import { getSession } from "@/lib/session";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "LockIn.AI - Intelligent Study Planner",
  description: "Stop procrastinating. Start locking in.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-white`}
      >
        <ConvexClientProvider session={session}>
          <GlobalBackground />
          <Navbar user={session?.user} />
          <div className="relative z-10 pt-20">
            {children}
          </div>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
