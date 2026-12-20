import {
    ShieldCheck,
    User,
    Users,
    ShoppingCart,
    Truck,
    Wallet,
} from "lucide-react";

const roles = [
    {
        title: "Organization Admin",
        icon: ShieldCheck,
        description:
            "Manage employees, departments, roles and supplier verification.",
    },
    {
        title: "Employee",
        icon: User,
        description:
            "Create purchase requests and track their approval progress.",
    },
    {
        title: "Department Manager",
        icon: Users,
        description:
            "Review departmental purchase requests and approval history.",
    },
    {
        title: "Procurement Officer",
        icon: ShoppingCart,
        description:
            "Manage RFQs, supplier selection, purchase orders and goods receipts.",
    },
    {
        title: "Supplier",
        icon: Truck,
        description:
            "Submit quotations, fulfill purchase orders and upload invoices.",
    },
    {
        title: "Finance Officer",
        icon: Wallet,
        description:
            "Manage budgets, expenditure approvals and invoice verification.",
    },
];

function RolesSection() {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="font-semibold text-primary">
                        BUILT FOR EVERY STAKEHOLDER
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-secondary sm:text-4xl">
                        One platform. Six specialized roles.
                    </h2>

                    <p className="mt-4 text-lg text-muted">
                        Give every stakeholder a dedicated workspace tailored to
                        their responsibilities.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {roles.map((role) => {
                        const Icon = role.icon;

                        return (
                            <article
                                key={role.title}
                                className="flex items-start gap-4 rounded-xl
                                           border border-border p-6"
                            >
                                <div className="shrink-0 rounded-lg bg-blue-50 p-3">
                                    <Icon
                                        size={24}
                                        className="text-primary"
                                        aria-hidden="true"
                                    />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-secondary">
                                        {role.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {role.description}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default RolesSection;
