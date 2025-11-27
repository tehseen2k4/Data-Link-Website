"use client";

import { Award, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export function CollaborationSection() {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/20 rounded-full blur-[150px]" />

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Card */}
                    <div className="relative p-8 sm:p-12 rounded-2xl border border-white/10 bg-card/50 backdrop-blur-xl overflow-hidden">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px]" />

                        <div className="relative z-10">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-sm mb-6">
                                <Award className="w-4 h-4 text-accent" />
                                <span className="text-sm font-medium text-foreground">
                                    Strategic Partnership
                                </span>
                            </div>

                            {/* Title */}
                            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                                <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                                    EPI-USE USA Collaboration
                                </span>
                            </h2>

                            {/* Description */}
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                Our collaboration with <span className="text-foreground font-semibold">EPI-USE USA</span> strengthened DataLink's SAP delivery framework, giving our teams exposure to global methodologies and enterprise-grade HR, Payroll, and SuccessFactors practices. This enhances the quality, reliability, and confidence behind every engagement we deliver.
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-6">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent p-2">
                                        <TrendingUp className="w-full h-full text-white" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-foreground">Global</div>
                                        <div className="text-sm text-muted-foreground">Methodologies</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary p-2">
                                        <Award className="w-full h-full text-white" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-foreground">Enterprise</div>
                                        <div className="text-sm text-muted-foreground">Grade Quality</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
