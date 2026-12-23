import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { UserRound, LogOut, ArrowLeftRight, Building2 } from "lucide-react";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { ROLE_LABELS } from "../constants/roles";
import { DASHBOARD_PATHS } from "../constants/dashboardPaths";
function AuthTestPage() {
    const navigate = useNavigate();

    const {
        user,
        isAuthenticated,
        activeWorkspace,
        workspaces,
        clearWorkspace,
        logout,
    } = useAuth();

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
    function handleSwitchWorkspace() {
        clearWorkspace();

        navigate("/select-workspace");
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    if (!activeWorkspace) {
        return <Navigate to="/select-workspace" replace />;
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

                    <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
                        <div className="flex items-center gap-3">
                            <Building2
                                size={24}
                                className="text-primary"
                                aria-hidden="true"
                            />

                            <h2 className="font-semibold text-secondary">
                                Active workspace
                            </h2>
                        </div>

                        <p className="mt-4 text-lg font-bold text-secondary">
                            {activeWorkspace.name}
                        </p>

                        <p className="mt-1 text-sm font-medium text-primary">
                            {ROLE_LABELS[activeWorkspace.role]}
                        </p>

                        {activeWorkspace.department && (
                            <p className="mt-1 text-sm text-muted">
                                {activeWorkspace.department}
                            </p>
                        )}

                        <div className="mt-4 border-t border-blue-200 pt-4">
                            <p className="text-xs text-muted">
                                Future dashboard destination
                            </p>

                            <p className="mt-1 break-all font-mono text-sm text-secondary">
                                {DASHBOARD_PATHS[activeWorkspace.role]}
                            </p>
                        </div>

                        {workspaces.length > 1 && (
                            <div className="mt-5">
                                <Button
                                    variant="secondary"
                                    onClick={handleSwitchWorkspace}
                                >
                                    <ArrowLeftRight
                                        size={18}
                                        aria-hidden="true"
                                    />
                                    Switch workspace
                                </Button>
                            </div>
                        )}
                    </div>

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
