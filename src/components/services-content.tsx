"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { Database, Users, Headphones, Code, ClipboardList, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ServicesContent() {
    const services = [
        {
            id: "sap",
            icon: Database,
            title: "SAP Consulting & Implementation",
            description: "We provide end-to-end SAP consulting services, helping organizations leverage the full power of the SAP ecosystem to drive business transformation.",
            features: [
                "S/4HANA Implementation & Migration",
                "SAP Solution Architecture Design",
                "Business Process Re-engineering",
                "SAP Fiori & UI5 Development",
                "Integration Services (SAP PI/PO, CPI)",
            ],
            gradient: "from-primary to-accent",
        },
        {
            id: "successfactors",
            icon: Users,
            title: "SuccessFactors Delivery",
            description: "Transform your HR operations with our expert SuccessFactors implementation and support services, covering the entire employee lifecycle.",
            features: [
                "Employee Central Implementation",
                "Performance & Goals Management",
                "Recruiting & Onboarding",
                "Learning Management System (LMS)",
                "Compensation & Payroll",
            ],
            gradient: "from-accent to-primary",
        },
        {
            id: "support",
            icon: Headphones,
            title: "SAP Support Services",
            description: "Ensure your SAP landscape runs smoothly with our dedicated support services, offering 24/7 monitoring and issue resolution.",
            features: [
                "L1, L2, & L3 Support",
                "Incident & Problem Management",
                "Change Request Management",
                "System Health Checks & Monitoring",
                "Performance Optimization",
            ],
            gradient: "from-primary via-accent to-primary",
        },
        {
            id: "engineering",
            icon: Code,
            title: "IT Project Engineering",
            description: "Beyond SAP, we offer comprehensive digital engineering services to build custom applications and modernize your IT infrastructure.",
            features: [
                "Full-Stack Web Development",
                "Cloud Engineering (AWS, Azure)",
                "DevOps & CI/CD Automation",
                "QA Automation & Testing",
                "Data Engineering & Analytics",
            ],
            gradient: "from-accent to-secondary",
        },
        {
            id: "pm",
            icon: ClipboardList,
            title: "Project Management Services",
            description: "Our certified project managers ensure your initiatives are delivered on time, within budget, and with the highest quality standards.",
            features: [
                "Project Planning & Governance",
                "Agile & Waterfall Methodologies",
                "Scope & Risk Management",
                "Stakeholder Communication",
                "Change Management",
            ],
            gradient: "from-secondary to-primary",
        },
    ];

    return (
        <>
            <Navbar />
            <main className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
                    <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />

                    <div className="container mx-auto relative z-10 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
                        >
                            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                                Our Services
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
                        >
                            Comprehensive SAP and digital engineering solutions tailored to your business needs. From strategy to execution, we are your partners in transformation.
                        </motion.p>
                    </div>
                </section>

                {/* Services List */}
                <section className="py-12 px-4 sm:px-6 lg:px-8">
                    <div className="container mx-auto space-y-24">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div
                                    key={service.id}
                                    id={service.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.8 }}
                                    className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}
                                >
                                    {/* Image/Icon Side */}
                                    <div className="w-full lg:w-1/2">
                                        <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
                                            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20 rounded-3xl blur-3xl`} />
                                            <div className="relative h-full bg-card/50 backdrop-blur-xl border border-white/10 rounded-3xl p-12 flex items-center justify-center">
                                                <Icon className="w-32 h-32 text-foreground opacity-80" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Side */}
                                    <div className="w-full lg:w-1/2 space-y-6">
                                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} p-2.5`}>
                                            <Icon className="w-full h-full text-white" />
                                        </div>
                                        <h2 className="text-3xl sm:text-4xl font-bold">{service.title}</h2>
                                        <p className="text-lg text-muted-foreground leading-relaxed">
                                            {service.description}
                                        </p>
                                        <ul className="space-y-4 pt-4">
                                            {service.features.map((feature, idx) => (
                                                <li key={idx} className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                                                    <span className="text-foreground">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="pt-6">
                                            <Button asChild className="bg-gradient-to-r from-primary to-accent">
                                                <Link href="/contact">Inquire About This Service</Link>
                                            </Button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="py-24 px-4 sm:px-6 lg:px-8">
                    <div className="container mx-auto text-center">
                        <div className="p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-background to-accent/10 border border-white/10">
                            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                                Whether you need a full-scale SAP implementation or expert engineering support, our team is ready to deliver.
                            </p>
                            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent px-8">
                                <Link href="/contact">Contact Us Now</Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
