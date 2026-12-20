import {
    ClipboardList,
    Users,
    Wallet,
    FileCheck,
    ShieldCheck,
    ChartNoAxesCombined,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
    {
        id: "purchase-requests",
        icon: ClipboardList,
        title: "Purchase Requests",
        description:
            "Create, submit and track purchase requests through structured approval workflows.",
    },
    {
        id: "supplier-management",
        icon: Users,
        title: "Supplier Management",
        description:
            "Manage verified suppliers, publish RFQs and compare competitive quotations.",
    },
    {
        id: "budget-management",
        icon: Wallet,
        title: "Budget Management",
        description:
            "Monitor departmental budgets, reserve funds and track procurement expenditure.",
    },
    {
        id: "invoice-matching",
        icon: FileCheck,
        title: "Invoice Matching",
        description:
            "Verify invoices against purchase orders and goods receipts using three-way matching.",
    },
    {
        id: "secure-workflows",
        icon: ShieldCheck,
        title: "Secure Workflows",
        description:
            "Manage role-based permissions, approval stages and procurement audit trails.",
    },
    {
        id: "analytics",
        icon: ChartNoAxesCombined,
        title: "Procurement Analytics",
        description:
            "Understand spending patterns, supplier performance and procurement activity.",
    },
];

function FeaturesSection() {
    return (
        <section id="features" className="scroll-mt-18 bg-white py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="font-semibold text-primary">
                        PLATFORM FEATURES
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-secondary sm:text-4xl">
                        Everything you need to manage procurement
                    </h2>

                    <p className="mt-4 text-lg text-muted">
                        Simplify every stage of your procurement lifecycle with
                        a unified enterprise platform.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                        <FeatureCard
                            key={feature.id}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturesSection;
