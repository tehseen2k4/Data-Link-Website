"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Users, Headphones, Code, ClipboardList } from "lucide-react";
import { motion } from "framer-motion";

const services = [
    {
        icon: Database,
        title: "SAP Consulting & Implementation",
        description: "End-to-end SAP consulting covering solution design, implementations, S/4HANA migration, and continuous improvement.",
        gradient: "from-primary to-accent",
    },
    {
        icon: Users,
        title: "SuccessFactors Delivery",
        description: "Complete coverage of the SuccessFactors suite including Employee Central, Payroll, Performance, Recruiting, and more.",
        gradient: "from-accent to-primary",
    },
    {
        icon: Headphones,
        title: "SAP Support Services",
        description: "L1-L3 Support, incident management, change requests, enhancements, and performance optimization.",
        gradient: "from-primary via-accent to-primary",
    },
    {
        icon: Code,
        title: "IT Project Engineering",
        description: "Full-stack development, cloud & DevOps engineering, QA automation, data engineering, and UI/UX design.",
        gradient: "from-accent to-secondary",
    },
    {
        icon: ClipboardList,
        title: "Project Management Services",
        description: "Certified PMs for project planning, governance, scope management, and SAP/IT transformation initiatives.",
        gradient: "from-secondary to-primary",
    },
];

export function ServicesSection() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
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
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" />

            <div className="container mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                            What We Deliver
                        </span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Comprehensive SAP and digital transformation services powered by expert consultants and global-quality delivery standards.
                    </p>
                </motion.div>

                {/* Service Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
                >
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div key={index} variants={cardVariants}>
                                <Card className="group h-full border-white/10 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                                    <CardHeader>
                                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} p-2.5 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                            <Icon className="w-full h-full text-white" />
                                        </div>
                                        <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-muted-foreground leading-relaxed">
                                            {service.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
