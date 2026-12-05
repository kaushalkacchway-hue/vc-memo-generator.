import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "VC Memo Generator", description: "Turn founder notes into an evidence-aware VC investment memo." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
