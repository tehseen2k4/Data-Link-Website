"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
            },
        },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

            {/* Glow Effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse delay-1000" />

            {/* Content */}
            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-5xl mx-auto text-center space-y-8"
                >
                    {/* Badge */}
                    <motion.div variants={itemVariants} className="flex justify-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
                            <Sparkles className="w-4 h-4 text-accent" />
                            <span className="text-sm font-medium text-foreground">
                                Global-Quality SAP Consulting
                            </span>
                        </div>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight"
                    >
                        <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                            SAP Consulting,
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                            SuccessFactors Delivery
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                            & Digital Engineering
                        </span>
                        <br />
                        <span className="text-muted-foreground text-3xl sm:text-4xl lg:text-5xl">
                            You Can Trust
                        </span>
                    </motion.h1>

                    {/* Sub-headline */}
                    <motion.p
                        variants={itemVariants}
                        className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
                    >
                        DataLink helps organizations deliver SAP and digital transformation
                        initiatives with expert consultants, engineering teams, and
                        global-quality delivery standards.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="group bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all text-base sm:text-lg px-8 py-6 shadow-lg shadow-primary/25"
                        >
                            <Link href="/contact" className="flex items-center gap-2">
                                Start Your SAP Project
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </Button>

                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="group border-primary/30 hover:bg-primary/10 text-base sm:text-lg px-8 py-6"
                        >
                            <Link href="/contact" className="flex items-center gap-2">
                                Request SAP Consultants
                                <Zap className="w-5 h-5 text-accent" />
                            </Link>
                        </Button>

                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="group border-accent/30 hover:bg-accent/10 text-base sm:text-lg px-8 py-6"
                        >
                            <Link href="/contact" className="flex items-center gap-2">
                                Hire Our Engineers
                                <Sparkles className="w-5 h-5 text-accent" />
                            </Link>
                        </Button>
                    </motion.div>

                    {/* Stats or Trust Indicators */}
                    <motion.div
                        variants={itemVariants}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-4xl mx-auto"
                    >
                        {[
                            { label: "SAP Projects", value: "100+" },
                            { label: "Expert Consultants", value: "50+" },
                            { label: "Countries Served", value: "10+" },
                            { label: "Client Satisfaction", value: "98%" },
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="text-center p-4 rounded-lg border border-white/5 bg-card/30 backdrop-blur-sm"
                            >
                                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-muted-foreground mt-1">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
                    <div className="w-1.5 h-3 bg-accent rounded-full" />
                </div>
            </motion.div>
        </section>
    );
}
