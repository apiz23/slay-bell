import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

// Poppins for main sans
const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["400", "600", "700"],
    display: "swap",
});

// JetBrains Mono for monospace
const jetbrainsMono = JetBrains_Mono({
    variable: "--font-jetbrains-mono",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Slaybell 🔔 – Chaotic Task Reminders",
    description:
        "Slaybell is the sassiest reminder app ever! Get roasted, beeped, and shocked into productivity while you procrastinate.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${poppins.className} ${jetbrainsMono.className} antialiased`}
                style={{ fontFamily: "var(--font-poppins), Arial, sans-serif" }}
            >
                {children}
                <Toaster />
            </body>
        </html>
    );
}
