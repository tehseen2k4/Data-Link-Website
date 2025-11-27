import { Metadata } from "next";
import { AboutContent } from "@/components/about-content";

export const metadata: Metadata = {
    title: "About Us | DataLink",
    description: "Learn about DataLink's mission, vision, and our team of expert SAP consultants and digital engineers.",
};

export default function AboutPage() {
    return <AboutContent />;
}
