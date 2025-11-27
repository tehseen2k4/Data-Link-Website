import Link from "next/link";
import { Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        company: [
            { label: "About Us", href: "/about" },
            { label: "Services", href: "/services" },
            { label: "Contact", href: "/contact" },
        ],
        services: [
            { label: "SAP Consulting", href: "/services#sap" },
            { label: "SuccessFactors", href: "/services#successfactors" },
            { label: "IT Engineering", href: "/services#engineering" },
            { label: "Project Management", href: "/services#pm" },
        ],
        contact: [
            { icon: Mail, label: "info@datalink.com", href: "mailto:info@datalink.com" },
            { icon: Phone, label: "+92 XXX XXX XXXX", href: "tel:+92XXXXXXXXX" },
            { icon: MapPin, label: "Pakistan", href: "#" },
        ],
    };

    return (
        <footer className="border-t border-white/10 bg-background/95 backdrop-blur-xl">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-block mb-4">
                            <div className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                                DataLink
                            </div>
                        </Link>
                        <p className="text-sm text-muted-foreground mb-4">
                            Delivering SAP and digital transformation services of global standards.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className="w-9 h-9 rounded-lg border border-white/10 bg-card/50 hover:bg-card hover:border-primary/30 transition-all flex items-center justify-center"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="w-4 h-4 text-muted-foreground" />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 rounded-lg border border-white/10 bg-card/50 hover:bg-card hover:border-primary/30 transition-all flex items-center justify-center"
                                aria-label="Twitter"
                            >
                                <Twitter className="w-4 h-4 text-muted-foreground" />
                            </a>
                        </div>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="font-semibold text-foreground mb-4">Company</h3>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services Links */}
                    <div>
                        <h3 className="font-semibold text-foreground mb-4">Services</h3>
                        <ul className="space-y-2">
                            {footerLinks.services.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-semibold text-foreground mb-4">Contact</h3>
                        <ul className="space-y-3">
                            {footerLinks.contact.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <li key={index}>
                                        <a
                                            href={item.href}
                                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <Icon className="w-4 h-4" />
                                            {item.label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-muted-foreground">
                            © {currentYear} DataLink. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link
                                href="#"
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="#"
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
