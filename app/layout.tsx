import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Voice-to-App", description: "Speak an idea, get a working app." };
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
