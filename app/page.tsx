"use client";

import { LightRays } from "@/components/ui/light-rays";
import Link from "next/link";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section with LightRays */}
            <div className="relative h-screen w-full overflow-hidden">
                <div className="relative z-10 flex h-full flex-col items-center justify-center gap-8 px-6 text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                        <span className="text-sm font-medium text-primary">
                            💅 Your productivity needs this energy
                        </span>
                    </div>

                    {/* Main Heading */}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight">
                            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                                GET ROASTED
                            </span>
                            <br />
                            <span className="text-foreground">
                                INTO PRODUCTIVITY
                            </span>
                        </h1>
                    </div>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                        Tired of boring productivity apps? SlayBell serves
                        savage roasts and hilarious consequences to keep you
                        accountable.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                        <Link
                            href="/tasks"
                            className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-chart-2 text-primary-foreground font-semibold text-base hover:shadow-lg transform hover:scale-105 transition-all duration-200 shadow-md hover:from-chart-2 hover:to-primary"
                        >
                            🎯 Start Slaying Tasks
                        </Link>
                        <button className="px-8 py-4 rounded-xl border border-primary/30 text-primary font-semibold text-base hover:bg-primary/10 transition-all duration-200 backdrop-blur-sm">
                            Watch Demo
                        </button>
                    </div>
                </div>

                {/* LightRays Component */}
                <LightRays />
            </div>
        </div>
    );
}
