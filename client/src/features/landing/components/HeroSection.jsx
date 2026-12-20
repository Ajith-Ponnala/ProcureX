import {
    ArrowRight,
    CheckCircle2,
    ClipboardList,
    FileText,
    Wallet,
    Users,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button";

const metrics = [
    {
        label: "Purchase Requests",
        value: "128",
        icon: ClipboardList,
    },
    {
        label: "Active RFQs",
        value: "24",
        icon: FileText,
    },
    {
        label: "Total Spend",
        value: "₹28.5L",
        icon: Wallet,
    },
    {
        label: "Verified Suppliers",
        value: "36",
        icon: Users,
    },
];

const monthlyActivity = [
    { month: "Jan", value: 35 },
    { month: "Feb", value: 50 },
    { month: "Mar", value: 42 },
    { month: "Apr", value: 65 },
    { month: "May", value: 55 },
    { month: "Jun", value: 85 },
];

function HeroSection() {
    const navigate = useNavigate();

    return (
        <section id="home" className="scroll-mt-18 bg-background">
            <div
                className="mx-auto grid max-w-7xl
                            items-center gap-12 px-6 py-20
                            lg:grid-cols-2 lg:py-28"
            >
                {/* Left side: Product introduction */}

                <div>
                    <span
                        className="inline-flex rounded-full
                                     bg-blue-100 px-4 py-2
                                     text-sm font-medium text-primary"
                    >
                        Smart Enterprise Procurement
                    </span>

                    <h1
                        className="mt-6 text-4xl font-bold
                                   leading-tight tracking-tight
                                   text-secondary sm:text-5xl
                                   lg:text-6xl"
                    >
                        Smarter Procurement.
                        <span className="block text-primary">
                            Better Decisions.
                        </span>
                    </h1>

                    <p
                        className="mt-6 max-w-xl text-lg
                                  leading-relaxed text-muted"
                    >
                        Manage purchase requests, supplier sourcing, approvals,
                        budgets and payments in one unified procurement
                        platform.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Button
                            onClick={() => navigate("/register/organization")}
                        >
                            Get Started
                            <ArrowRight size={18} />
                        </Button>

                        <a
                            href="#features"
                            className="inline-flex items-center
                                       justify-center rounded-lg
                                       border border-border bg-white
                                       px-6 py-3 font-medium
                                       hover:bg-slate-100"
                        >
                            Explore Features
                        </a>
                    </div>

                    <div
                        className="mt-8 flex items-center
                                    gap-2 text-sm text-muted"
                    >
                        <CheckCircle2
                            size={18}
                            className="shrink-0 text-green-600"
                        />
                        Built for companies and educational institutions
                    </div>
                </div>

                {/* Right side: Dashboard preview */}

                <div
                    className="rounded-2xl border border-border
                                bg-white p-5 shadow-xl sm:p-6"
                >
                    <div className="flex items-center justify-between">
                        <h2 className="font-semibold text-secondary">
                            Procurement Overview
                        </h2>

                        <span className="text-xs text-muted">Demo</span>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4">
                        {metrics.map((metric) => {
                            const Icon = metric.icon;

                            return (
                                <div
                                    key={metric.label}
                                    className="rounded-xl border
                                               border-border
                                               bg-background p-4"
                                >
                                    <Icon size={22} className="text-primary" />

                                    <p className="mt-3 text-xs text-muted">
                                        {metric.label}
                                    </p>

                                    <p
                                        className="mt-1 text-2xl
                                                  font-bold text-secondary"
                                    >
                                        {metric.value}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div
                        className="mt-6 rounded-xl border
                                    border-border p-4"
                    >
                        <h3 className="text-sm font-semibold">
                            Monthly Procurement Activity
                        </h3>

                        <div className="mt-6 grid grid-cols-6 gap-3">
                            {monthlyActivity.map((activity) => (
                                <div
                                    key={activity.month}
                                    className="flex flex-col items-center"
                                >
                                    <div
                                        className="flex h-28 w-full
                                                    items-end justify-center"
                                    >
                                        <div
                                            className="w-full max-w-10
                                                       rounded-t-md
                                                       bg-primary"
                                            style={{
                                                height: `${activity.value}%`,
                                            }}
                                            title={`${activity.value} requests`}
                                        />
                                    </div>

                                    <span className="mt-2 text-xs text-muted">
                                        {activity.month}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
