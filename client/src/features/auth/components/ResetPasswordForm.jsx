import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { LockKeyhole, ShieldCheck, LoaderCircle } from "lucide-react";

import PasswordInput from "../../../components/ui/PasswordInput";
import Button from "../../../components/ui/Button";

import { resetPasswordSchema } from "../validation/resetPasswordSchema";
import { resetPassword } from "../../../services/passwordRecoveryService";

function ResetPasswordForm({ token }) {
    const [isCompleted, setIsCompleted] = useState(false);
    const [requestError, setRequestError] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(resetPasswordSchema),

        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });

    async function onSubmit() {
        setRequestError("");

        try {
            const result = await resetPassword(token);

            if (!result.success) {
                setRequestError(
                    "This reset link is no longer valid. Request a new one.",
                );
                return;
            }

            reset();
            setIsCompleted(true);
        } catch {
            setRequestError("Unable to reset your password. Please try again.");
        }
    }

    if (isCompleted) {
        return (
            <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50">
                    <ShieldCheck
                        size={30}
                        className="text-green-600"
                        aria-hidden="true"
                    />
                </div>

                <h2 className="mt-6 text-3xl font-bold text-secondary">
                    Password reset simulation complete
                </h2>

                <p className="mt-3 leading-relaxed text-muted">
                    The reset token has been consumed in demo mode. No actual
                    account password has been changed.
                </p>

                <Link
                    to="/login"
                    className="mt-8 flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-primary-dark"
                >
                    Back to login
                </Link>
            </div>
        );
    }

    return (
        <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
                <LockKeyhole
                    size={30}
                    className="text-primary"
                    aria-hidden="true"
                />
            </div>

            <h2 className="mt-6 text-3xl font-bold text-secondary">
                Create a new password
            </h2>

            <p className="mt-3 leading-relaxed text-muted">
                Choose a new password for your ProcureX account.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 space-y-5"
                noValidate
            >
                <PasswordInput
                    id="password"
                    label="New password"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    disabled={isSubmitting}
                    error={errors.password?.message}
                    {...register("password")}
                />

                <p className="text-xs leading-relaxed text-muted">
                    Use 8–128 characters, including uppercase, lowercase, a
                    number and a special character.
                </p>

                <PasswordInput
                    id="confirmPassword"
                    label="Confirm password"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    disabled={isSubmitting}
                    error={errors.confirmPassword?.message}
                    {...register("confirmPassword")}
                />

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting && (
                        <LoaderCircle
                            size={18}
                            className="animate-spin"
                            aria-hidden="true"
                        />
                    )}

                    {isSubmitting ? "Resetting password..." : "Reset Password"}
                </Button>

                {requestError && (
                    <div
                        role="alert"
                        className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                    >
                        <p>{requestError}</p>

                        <Link
                            to="/forgot-password"
                            className="mt-2 inline-block font-medium underline"
                        >
                            Request a new reset link
                        </Link>
                    </div>
                )}
            </form>
        </div>
    );
}

export default ResetPasswordForm;
