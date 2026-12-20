import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "../ui/Button";
import { Link, useNavigate } from "react-router-dom";

const navigationLinks = [
    { label: "Home", href: "/#home" },
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#workflow" },
];

function Navbar() {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function handleLogin() {
        closeMenu();
        navigate("/login");
    }

    function handleRegister() {
        closeMenu();
        navigate("/register/organization");
    }

    function toggleMenu() {
        setIsMenuOpen((previous) => !previous);
    }

    function closeMenu() {
        setIsMenuOpen(false);
    }

    return (
        <header
            className="sticky top-0 z-50 border-b
                           border-border bg-white"
        >
            <nav
                className="mx-auto flex h-18 max-w-7xl
                            items-center justify-between px-6"
            >
                <Link to="/" onClick={closeMenu}>
                    <Logo />
                </Link>

                {/* Desktop navigation */}

                <div className="hidden items-center gap-8 md:flex">
                    {navigationLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted
                                       transition-colors hover:text-primary"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop authentication actions */}

                <div className="hidden items-center gap-3 md:flex">
                    <Button variant="secondary" onClick={handleLogin}>
                        Login
                    </Button>

                    <Button onClick={handleRegister}>Get Started</Button>
                </div>

                {/* Mobile menu toggle */}

                <button
                    type="button"
                    onClick={toggleMenu}
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    className="rounded-lg p-2 text-secondary
                               hover:bg-slate-100 md:hidden"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile navigation */}

            <div
                id="mobile-navigation"
                className={`${isMenuOpen ? "block" : "hidden"}
                            border-t border-border px-6 py-4 md:hidden`}
            >
                <div className="flex flex-col gap-4">
                    {navigationLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={closeMenu}
                            className="font-medium text-muted
                                       hover:text-primary"
                        >
                            {link.label}
                        </a>
                    ))}

                    <Button variant="secondary" onClick={handleLogin}>
                        Login
                    </Button>

                    <Button onClick={handleRegister}>Get Started</Button>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
