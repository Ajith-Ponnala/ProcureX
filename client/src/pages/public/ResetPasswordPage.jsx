import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

import LoadingSpinner from "../../components/ui/LoadingSpinner";

import ResetPasswordForm from "../../features/auth/components/ResetPasswordForm";

import { validateResetToken } from "../../services/passwordRecoveryService";

const statusMessages = {
    INVALID: "This password reset link is missing or invalid.",
    EXPIRED: "This password reset link has expired.",
    USED: "This password reset link has already been used.",
    ERROR: "We could not validate your reset link. Please try again.",
};

function ResetPasswordPage() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    const [result, setResult] = useState(null);

    useEffect(() => {
        if (!token) {
            return;
        }

        let ignore = false;

        async function checkToken() {
            try {
                const response = await validateResetToken(token);

                if (!ignore) {
                    setResult({
                        token,
                        status: response.status,
                    });
                }
            } catch {
                if (!ignore) {
                    setResult({
                        token,
                        status: "ERROR",
                    });
                }
            }
        }

        checkToken();

        return () => {
            ignore = true;
        };
    }, [token]);

    if (token && (!result || result.token !== token)) {
        return <LoadingSpinner message="Validating your reset link..." />;
    }

    const status = token ? result.status : "INVALID";

    if (status !== "VALID") {
        return (
            <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                    <ShieldAlert
                        size={32}
                        className="text-red-600"
                        aria-hidden="true"
                    />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-secondary">
                    Reset link unavailable
                </h2>

                <p className="mt-3 leading-relaxed text-muted">
                    {statusMessages[status] || statusMessages.ERROR}
                </p>

                <Link
                    to="/forgot-password"
                    className="mt-8 inline-flex rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-primary-dark"
                >
                    Request a new reset link
                </Link>

                <Link
                    to="/login"
                    className="mt-5 block text-sm font-medium text-primary hover:underline"
                >
                    Back to login
                </Link>
            </div>
        );
    }

    return <ResetPasswordForm key={token} token={token} />;
}

export default ResetPasswordPage;
