import {
    ClipboardList,
    CheckCircle,
    FileText,
    Wallet,
    PackageCheck,
    Receipt,
} from "lucide-react";

const steps = [
    {
        id: 1,
        icon: ClipboardList,
        title: "Create Request",
        description:
            "Employees submit purchase requests with item details and estimated costs.",
    },
    {
        id: 2,
        icon: CheckCircle,
        title: "Manager Approval",
        description:
            "Department managers review and approve purchase requirements.",
    },
    {
        id: 3,
        icon: FileText,
        title: "Source Suppliers",
        description:
            "Procurement officers publish RFQs and evaluate supplier quotations.",
    },
    {
        id: 4,
        icon: Wallet,
        title: "Finance Approval",
        description:
            "Finance officers verify available budgets and reserve the required funds.",
    },
    {
        id: 5,
        icon: PackageCheck,
        title: "Order and Receive",
        description:
            "Generate purchase orders, track deliveries and record accepted goods.",
    },
    {
        id: 6,
        icon: Receipt,
        title: "Verify and Pay",
        description:
            "Match invoices with purchase orders and receipts before simulated payment.",
    },
];

function WorkflowSection() {
    return (
        <section id="workflow" className="scroll-mt-18 bg-background py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="font-semibold text-primary">HOW IT WORKS</p>

                    <h2 className="mt-3 text-3xl font-bold text-secondary sm:text-4xl">
                        From purchase request to payment
                    </h2>

                    <p className="mt-4 text-lg text-muted">
                        A structured procurement workflow that connects every
                        stakeholder.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {steps.map((step) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.id}
                                className="rounded-xl border border-border bg-white p-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div
                                        className="flex h-12 w-12 items-center
                                                   justify-center rounded-lg bg-blue-50"
                                    >
                                        <Icon
                                            size={24}
                                            className="text-primary"
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <span className="text-3xl font-bold text-slate-300">
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="mt-5 text-xl font-semibold text-secondary">
                                    {step.title}
                                </h3>

                                <p className="mt-3 leading-relaxed text-muted">
                                    {step.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default WorkflowSection;
