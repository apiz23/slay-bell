// components/minimal-navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "./mode-toggle";

export default function MinimalNavbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
            <div className="max-w-7xl mx-auto px-6 py-3">
                <div className="flex items-center justify-between">
                    {/* Logo only */}
                    <Link
                        href="/"
                        className="flex items-center space-x-2 group"
                    >
                        <div className="text-xl transition-transform group-hover:scale-110">
                            🔔
                        </div>
                        <span className="text-lg font-semibold text-foreground">
                            SlayBell
                        </span>
                    </Link>

                    <div className="flex justify-between gap-3">
                        <ModeToggle />
                        <Link
                            href={pathname === "/tasks" ? "/" : "/tasks"}
                            className="px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                        >
                            {pathname === "/tasks" ? "Home" : "Tasks"}
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
