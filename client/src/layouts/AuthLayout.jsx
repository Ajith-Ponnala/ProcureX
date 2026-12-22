import { Link, Outlet } from "react-router-dom";
import { ArrowLeft, CheckCircle2, PackageCheck } from "lucide-react";
import Logo from "../components/common/Logo";

const benefits = [
    "Structured approval workflows",
    "Competitive supplier sourcing",
    "Departmental budget control",
    "Transparent procurement records",
];

function AuthLayout() {
    return (
        <div className="grid min-h-screen bg-white lg:grid-cols-2">
            {/* Branding panel */}

            <aside
                className="hidden flex-col justify-between
                           bg-secondary p-12 text-white lg:flex xl:p-16"
            >
                <Link to="/" className="inline-flex w-fit items-center gap-3">
                    <div className="rounded-lg bg-primary p-2">
                        <PackageCheck size={28} aria-hidden="true" />
                    </div>

                    <span className="text-3xl font-bold">
                        Procure<span className="text-blue-400">X</span>
                    </span>
                </Link>

                <div className="my-16">
                    <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
                        Smarter Procurement.
                        <span className="mt-2 block text-blue-400">
                            Better Decisions.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">
                        Your entire procurement lifecycle, connected in one
                        unified workspace.
                    </p>

                    <ul className="mt-10 space-y-5">
                        {benefits.map((benefit) => (
                            <li
                                key={benefit}
                                className="flex items-center gap-3"
                            >
                                <CheckCircle2
                                    size={22}
                                    className="shrink-0 text-blue-400"
                                    aria-hidden="true"
                                />

                                <span className="text-slate-200">
                                    {benefit}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="text-sm text-slate-400">
                    Built for companies and educational institutions.
                </p>
            </aside>

            {/* Authentication panel */}

            <main className="flex flex-col px-6 py-8 sm:px-12">
                <div className="mx-auto w-full max-w-lg">
                    <div className="mb-8 lg:hidden">
                        <Link to="/">
                            <Logo />
                        </Link>
                    </div>

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2
                                   text-sm text-muted hover:text-primary"
                    >
                        <ArrowLeft size={16} aria-hidden="true" />
                        Back to home
                    </Link>
                </div>

                <div className="flex flex-1 items-center justify-center py-10">
                    <div className="w-full max-w-lg">
                        <Outlet />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AuthLayout;
