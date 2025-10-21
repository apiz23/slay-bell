// app/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function HomePage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const features = [
        {
            icon: "🔥",
            title: "Savage Roasts",
            description: "Get brutally honest reminders that actually work",
        },
        {
            icon: "⏰",
            title: "Smart Alerts",
            description: "Customizable alerts with personality",
        },
        {
            icon: "💅",
            title: "Slay Mode",
            description: "Aesthetic that matches your energy",
        },
        {
            icon: "🎯",
            title: "Focus Mode",
            description: "Escape mechanisms to keep you accountable",
        },
    ];

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-background">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-chart-2/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-10 px-6 py-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <div className="text-2xl">🔔</div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                            SlayBell
                        </span>
                    </div>
                    <Link
                        href="/tasks"
                        className="px-6 py-2 rounded-full bg-gradient-to-r from-primary to-chart-2 text-primary-foreground font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 shadow-sm"
                    >
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative z-10 px-6 pt-20 pb-32">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center space-x-2 mb-6 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border">
                        <span className="text-sm text-muted-foreground">
                            💅 Your productivity needs this energy
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-1 bg-clip-text text-transparent">
                            GET ROASTED
                        </span>
                        <br />
                        <span className="text-foreground">
                            INTO PRODUCTIVITY
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
                        Tired of boring productivity apps? SlayBell serves
                        savage roasts and hilarious consequences to keep you
                        accountable. Your tasks won&apos;t know what hit them.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
                        <Link
                            href="/tasks"
                            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-chart-2 text-primary-foreground font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 shadow-md"
                        >
                            🎯 Start Slaying Tasks
                        </Link>
                        <button className="px-8 py-4 rounded-2xl border-2 border-primary text-primary font-bold text-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm">
                            Watch Demo
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary">
                                99%
                            </div>
                            <div className="text-sm text-muted-foreground">
                                More Savage
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-chart-2">
                                420%
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Extra Slay
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-chart-1">
                                69
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Roast Types
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-destructive">
                                24/7
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Judgment
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="relative z-10 px-6 pb-32">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
                        Why SlayBell Hits Different
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:bg-card/80 transition-all duration-300 hover:scale-105 cursor-pointer shadow-sm hover:shadow-md"
                            >
                                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-foreground">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="relative z-10 px-6 pb-20">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="bg-gradient-to-r from-primary to-chart-2 rounded-3xl p-12 shadow-xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                            Ready to Get Roasted?
                        </h2>
                        <p className="text-primary-foreground/80 mb-8 text-lg">
                            Join thousands of queens slaying their task list
                            with attitude
                        </p>
                        <Link
                            href="/tasks"
                            className="inline-block px-8 py-4 bg-background text-primary font-bold rounded-xl hover:scale-105 transform transition-all duration-300 shadow-md hover:shadow-lg"
                        >
                            💅 Start Slaying Now
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
