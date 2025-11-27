import { Metadata } from "next";
import { ContactContent } from "@/components/contact-content";

export const metadata: Metadata = {
    title: "Contact Us | DataLink",
    description: "Get in touch with DataLink for SAP consulting, SuccessFactors implementation, and digital engineering inquiries.",
};

export default function ContactPage() {
    return <ContactContent />;
}
