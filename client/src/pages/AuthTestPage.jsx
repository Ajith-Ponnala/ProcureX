import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { UserRound, LogOut } from "lucide-react";

import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { ROLE_LABELS } from "../constants/roles";

function AuthTestPage() {
    const navigate = useNavigate();

    const { user, isAuthenticated, logout } = useAuth();

    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");

    async function handleLogout() {
        setIsLoggingOut(true);
        setLogoutError("");

        try {
            await logout();

            navigate("/login", {
                replace: true,
            });
        } catch {
            setLogoutError("Unable to sign out. Please try again.");
        } finally {
            setIsLoggingOut(false);
        }
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <main className="min-h-screen bg-background px-6 py-16">
            <div className="mx-auto max-w-3xl">
                <div className="rounded-xl border border-border bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                            <UserRound
                                size={28}
                                className="text-primary"
                                aria-hidden="true"
                            />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-secondary">
                                Welcome, {user.fullName}
                            </h1>

                            <p className="text-sm text-muted">{user.email}</p>
                        </div>
                    </div>

                    <p className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
                        Mock authentication successful.
                    </p>

                    <h2 className="mt-8 text-lg font-semibold">
                        Organization memberships
                    </h2>

                    <div className="mt-4 space-y-3">
                        {user.memberships.map((membership) => (
                            <div
                                key={membership.id}
                                className="rounded-lg border border-border p-4"
                            >
                                <h3 className="font-semibold">
                                    {membership.organization.name}
                                </h3>

                                <p className="mt-1 text-sm text-primary">
                                    {ROLE_LABELS[membership.role]}
                                </p>

                                <p className="mt-1 text-sm text-muted">
                                    {membership.department ||
                                        "No department assigned"}
                                </p>
                            </div>
                        ))}

                        {user.memberships.length === 0 && (
                            <p className="text-sm text-muted">
                                No internal organization memberships.
                            </p>
                        )}
                    </div>

                    {user.supplierProfile && (
                        <div className="mt-6 rounded-lg border border-border p-4">
                            <h2 className="font-semibold">
                                Supplier workspace
                            </h2>

                            <p className="mt-2 text-sm text-muted">
                                {user.supplierProfile.businessName}
                            </p>
                        </div>
                    )}

                    <div className="mt-8">
                        <Button
                            variant="danger"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                        >
                            <LogOut size={18} aria-hidden="true" />

                            {isLoggingOut ? "Signing out..." : "Sign out"}
                        </Button>

                        {logoutError && (
                            <p
                                role="alert"
                                className="mt-3 text-sm text-red-600"
                            >
                                {logoutError}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

export default AuthTestPage;
