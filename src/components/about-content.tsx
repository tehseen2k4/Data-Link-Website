"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { Target, Lightbulb, Users, Award } from "lucide-react";

export function AboutContent() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    return (
        <>
            <Navbar />
            <main className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

                    <div className="container mx-auto relative z-10 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
                        >
                            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                                About DataLink
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
                        >
                            We are a premier SAP consulting and digital engineering firm dedicated to transforming businesses through innovative technology solutions and global-quality delivery.
                        </motion.p>
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/10">
                    <div className="container mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Mission */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="p-8 rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm"
                            >
                                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-6">
                                    <Target className="w-6 h-6 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    To empower organizations with world-class SAP solutions and digital engineering expertise, enabling them to achieve operational excellence and sustainable growth through technology.
                                </p>
                            </motion.div>

                            {/* Vision */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="p-8 rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm"
                            >
                                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-6">
                                    <Lightbulb className="w-6 h-6 text-accent" />
                                </div>
                                <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    To be the global partner of choice for digital transformation, recognized for our innovation, quality, and unwavering commitment to client success in the SAP ecosystem.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Our Story / Who We Are */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
                    <div className="container mx-auto max-w-4xl">
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <motion.div variants={itemVariants} className="text-center mb-12">
                                <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
                                <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
                            </motion.div>

                            <motion.div variants={itemVariants} className="prose prose-lg dark:prose-invert mx-auto text-muted-foreground">
                                <p>
                                    DataLink was founded with a clear purpose: to bridge the gap between complex enterprise technology and tangible business value. With deep roots in SAP consulting and a forward-looking approach to digital engineering, we have established ourselves as a trusted partner for organizations navigating their digital transformation journeys.
                                </p>
                                <p>
                                    Our team comprises seasoned SAP architects, SuccessFactors experts, and full-stack engineers who bring decades of combined experience to every project. We pride ourselves on our ability to deliver enterprise-grade solutions with the agility and personalized attention of a boutique firm.
                                </p>
                                <p>
                                    Through our strategic collaboration with industry leaders like EPI-USE USA, we have honed our methodologies to meet global standards, ensuring that our clients receive nothing short of excellence in every engagement.
                                </p>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* Core Values */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/10 relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />

                    <div className="container mx-auto relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                            <p className="text-muted-foreground">The principles that guide everything we do.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: Award,
                                    title: "Excellence",
                                    desc: "We never settle for 'good enough'. We strive for perfection in every line of code and every configuration.",
                                },
                                {
                                    icon: Users,
                                    title: "Client-Centricity",
                                    desc: "Your success is our success. We work as an extension of your team, prioritizing your goals above all else.",
                                },
                                {
                                    icon: Lightbulb,
                                    title: "Innovation",
                                    desc: "We constantly explore new technologies and methodologies to deliver future-proof solutions.",
                                },
                            ].map((value, index) => {
                                const Icon = value.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1, duration: 0.5 }}
                                        className="text-center p-6 rounded-xl border border-white/5 bg-background/50 backdrop-blur-sm hover:border-primary/30 transition-colors"
                                    >
                                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-6">
                                            <Icon className="w-8 h-8 text-foreground" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                                        <p className="text-muted-foreground">{value.desc}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
