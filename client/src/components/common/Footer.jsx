import { Link } from "react-router-dom";
import { PackageCheck } from "lucide-react";

const platformLinks = [
    { label: "Home", href: "/#home" },
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#workflow" },
];

const accountLinks = [
    { label: "Login", path: "/login" },
    {
        label: "Register Organization",
        path: "/register/organization",
    },
    {
        label: "Become a Supplier",
        path: "/register/supplier",
    },
];

const currentYear = new Date().getFullYear();

function Footer() {
    return (
        <footer className="bg-secondary text-white">
            <div className="mx-auto max-w-7xl px-6 py-12">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                        <Link to="/" className="inline-flex items-center gap-2">
                            <PackageCheck
                                size={30}
                                className="text-blue-400"
                                aria-hidden="true"
                            />

                            <span className="text-2xl font-bold">
                                Procure<span className="text-blue-400">X</span>
                            </span>
                        </Link>

                        <p className="mt-4 max-w-sm leading-relaxed text-slate-400">
                            Smarter Procurement. Better Decisions. A unified
                            procurement management platform for companies and
                            educational institutions.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold">Platform</h3>

                        <ul className="mt-4 space-y-3">
                            {platformLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-slate-400 hover:text-white"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold">Get Started</h3>

                        <ul className="mt-4 space-y-3">
                            {accountLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-slate-400 hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div
                    className="mt-10 flex flex-col gap-3 border-t
                               border-slate-700 pt-6 text-sm text-slate-400
                               sm:flex-row sm:justify-between"
                >
                    <p>© {currentYear} ProcureX. All rights reserved.</p>

                    <p>Educational software project.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
