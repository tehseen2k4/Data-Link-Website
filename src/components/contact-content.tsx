"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export function ContactContent() {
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
                                Get in Touch
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
                        >
                            Ready to start your transformation journey? Contact us for SAP consulting, SuccessFactors implementation, or digital engineering services.
                        </motion.p>
                    </div>
                </section>

                {/* Contact Content */}
                <section className="py-12 px-4 sm:px-6 lg:px-8">
                    <div className="container mx-auto max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Contact Information */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="space-y-8"
                            >
                                <div>
                                    <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                                    <p className="text-muted-foreground text-lg mb-8">
                                        Our team is available to discuss your project requirements and answer any questions you may have.
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <Card className="border-white/10 bg-card/50 backdrop-blur-sm">
                                        <CardContent className="flex items-start gap-4 p-6">
                                            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                                                <Mail className="w-6 h-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                                                <p className="text-muted-foreground mb-2">For general inquiries and project discussions:</p>
                                                <a href="mailto:info@datalink.com" className="text-accent hover:underline">info@datalink.com</a>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="border-white/10 bg-card/50 backdrop-blur-sm">
                                        <CardContent className="flex items-start gap-4 p-6">
                                            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                                                <Phone className="w-6 h-6 text-accent" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg mb-1">Call Us</h3>
                                                <p className="text-muted-foreground mb-2">Mon-Fri from 9am to 6pm:</p>
                                                <a href="tel:+92XXXXXXXXX" className="text-accent hover:underline">+92 XXX XXX XXXX</a>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="border-white/10 bg-card/50 backdrop-blur-sm">
                                        <CardContent className="flex items-start gap-4 p-6">
                                            <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                                                <MapPin className="w-6 h-6 text-secondary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg mb-1">Visit Us</h3>
                                                <p className="text-muted-foreground">
                                                    [Address Line 1]<br />
                                                    [Address Line 2]<br />
                                                    Pakistan
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </motion.div>

                            {/* Contact Form */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <Card className="border-white/10 bg-card/30 backdrop-blur-xl h-full">
                                    <CardContent className="p-8">
                                        <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                                        <form className="space-y-6">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                                                    <Input id="firstName" placeholder="John" className="bg-background/50 border-white/10" />
                                                </div>
                                                <div className="space-y-2">
                                                    <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                                                    <Input id="lastName" placeholder="Doe" className="bg-background/50 border-white/10" />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label htmlFor="email" className="text-sm font-medium">Email</label>
                                                <Input id="email" type="email" placeholder="john@example.com" className="bg-background/50 border-white/10" />
                                            </div>

                                            <div className="space-y-2">
                                                <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                                                <Input id="subject" placeholder="Project Inquiry" className="bg-background/50 border-white/10" />
                                            </div>

                                            <div className="space-y-2">
                                                <label htmlFor="message" className="text-sm font-medium">Message</label>
                                                <Textarea
                                                    id="message"
                                                    placeholder="Tell us about your project..."
                                                    className="min-h-[150px] bg-background/50 border-white/10"
                                                />
                                            </div>

                                            <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
                                                Send Message
                                                <Send className="w-4 h-4 ml-2" />
                                            </Button>
                                        </form>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
