import { Metadata } from "next";
import { ServicesContent } from "@/components/services-content";

export const metadata: Metadata = {
    title: "Our Services | DataLink",
    description: "Explore DataLink's comprehensive services including SAP Consulting, SuccessFactors Delivery, Support, and IT Project Engineering.",
};

export default function ServicesPage() {
    return <ServicesContent />;
}
