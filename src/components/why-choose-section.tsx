"use client";

import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
    "SAP-focused consulting firm",
    "SuccessFactors and S/4HANA specialists",
    "Professional, trained, highly skilled engineers",
    "Global delivery capability at regional cost",
    "Proven methodologies via EPI-USE USA success",
    "Fast deployment, flexible models",
    "Transparent, quality-driven execution",
];

export function WhyChooseSection() {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />

            <div className="container mx-auto relative z-10">
                <div className="max-w-5xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                                Why Companies Choose DataLink
                            </span>
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            We combine SAP expertise with modern engineering practices to deliver transformation projects that drive real business outcomes.
                        </p>
                    </motion.div>

                    {/* Reasons Grid */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        {reasons.map((reason, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex items-start gap-4 p-6 rounded-lg border border-white/5 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:border-primary/20 transition-all duration-300"
                            >
                                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                                <p className="text-foreground font-medium">{reason}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
