import { Routes, Route, Link } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";

import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import OrganizationRegisterPage from "../pages/public/OrganizationRegisterPage";
import SupplierRegisterPage from "../pages/public/SupplierRegisterPage";
import AcceptInvitationPage from "../pages/public/AcceptInvitationPage";

import ForgotPasswordPage from "../pages/public/ForgotPasswordPage";
import ResetPasswordPage from "../pages/public/ResetPasswordPage";

import AuthTestPage from "../pages/AuthTestPage";

import WorkspaceSelectionPage from "../pages/WorkspaceSelectionPage";

function AppRoutes() {
    return (
        <Routes>
            {/* Public website */}

            <Route path="/" element={<PublicLayout />}>
                <Route index element={<LandingPage />} />

                <Route
                    path="*"
                    element={
                        <div className="px-6 py-24 text-center">
                            <h1 className="text-4xl font-bold">
                                404 - Page Not Found
                            </h1>

                            <Link
                                to="/"
                                className="mt-4 inline-block text-primary"
                            >
                                Return to Home
                            </Link>
                        </div>
                    }
                />
            </Route>

            {/* Authentication pages */}

            <Route element={<AuthLayout />}>
                <Route path="login" element={<LoginPage />} />

                <Route
                    path="register/organization"
                    element={<OrganizationRegisterPage />}
                />

                <Route
                    path="register/supplier"
                    element={<SupplierRegisterPage />}
                />
                <Route
                    path="invite/accept"
                    element={<AcceptInvitationPage />}
                />
                <Route
                    path="forgot-password"
                    element={<ForgotPasswordPage />}
                />

                <Route path="reset-password" element={<ResetPasswordPage />} />
            </Route>
            <Route
                path="/select-workspace"
                element={<WorkspaceSelectionPage />}
            />
            <Route path="/auth-test" element={<AuthTestPage />} />
        </Routes>
    );
}

export default AppRoutes;
