import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { Building2, LogOut, ShieldAlert } from "lucide-react";

import Logo from "../components/common/Logo";
import Button from "../components/ui/Button";

import WorkspaceCard from "../features/auth/components/WorkspaceCard";

import { useAuth } from "../hooks/useAuth";

function WorkspaceSelectionPage() {
    const navigate = useNavigate();

    const { user, isAuthenticated, workspaces, selectWorkspace, logout } =
        useAuth();

    const [error, setError] = useState("");
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    function handleWorkspaceSelection(workspaceId) {
        setError("");

        try {
            selectWorkspace(workspaceId);

            navigate("/auth-test", {
                replace: true,
            });
        } catch {
            setError("Unable to select this workspace. Please try again.");
        }
    }

    async function handleLogout() {
        setIsLoggingOut(true);
        setError("");

        try {
            await logout();

            navigate("/login", {
                replace: true,
            });
        } catch {
            setError("Unable to sign out.");
        } finally {
            setIsLoggingOut(false);
        }
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <main className="min-h-screen bg-background px-6 py-12">
            <div className="mx-auto max-w-xl">
                <div className="flex justify-center">
                    <Logo />
                </div>

                <div className="mt-10 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                        <Building2
                            size={26}
                            className="text-primary"
                            aria-hidden="true"
                        />
                    </div>

                    <h1 className="mt-5 text-2xl font-bold text-secondary sm:text-3xl">
                        Select your workspace
                    </h1>

                    <p className="mt-3 leading-relaxed text-muted">
                        Welcome, {user.fullName}. Choose a workspace to continue
                        to ProcureX.
                    </p>

                    {workspaces.length > 0 ? (
                        <div className="mt-8 space-y-4">
                            {workspaces.map((workspace) => (
                                <WorkspaceCard
                                    key={workspace.id}
                                    workspace={workspace}
                                    onSelect={handleWorkspaceSelection}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-5">
                            <ShieldAlert
                                size={26}
                                className="text-amber-600"
                                aria-hidden="true"
                            />

                            <h2 className="mt-3 font-semibold text-secondary">
                                No available workspaces
                            </h2>

                            <p className="mt-2 text-sm text-muted">
                                Contact your organization administrator to
                                request access.
                            </p>
                        </div>
                    )}

                    {error && (
                        <p role="alert" className="mt-4 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <div className="mt-8 border-t border-border pt-6">
                        <p className="text-sm text-muted">Signed in as</p>

                        <p className="mt-1 break-all text-sm font-medium text-secondary">
                            {user.email}
                        </p>

                        <div className="mt-4">
                            <Button
                                variant="secondary"
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                            >
                                <LogOut size={18} aria-hidden="true" />

                                {isLoggingOut ? "Signing out..." : "Sign out"}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default WorkspaceSelectionPage;
