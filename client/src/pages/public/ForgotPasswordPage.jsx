import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { KeyRound, MailCheck, ArrowLeft, LoaderCircle } from "lucide-react";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import { forgotPasswordSchema } from "../../features/auth/validation/forgotPasswordSchema";

import { requestPasswordReset } from "../../services/passwordRecoveryService";

function ForgotPasswordPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [requestError, setRequestError] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(forgotPasswordSchema),

        defaultValues: {
            email: "",
        },
    });

    async function onSubmit() {
        setRequestError("");

        try {
            await requestPasswordReset();
            setIsSubmitted(true);
        } catch {
            setRequestError(
                "Unable to process your request. Please try again.",
            );
        }
    }

    function tryAnotherEmail() {
        reset();
        setRequestError("");
        setIsSubmitted(false);
    }

    if (isSubmitted) {
        return (
            <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
                    <MailCheck
                        size={30}
                        className="text-primary"
                        aria-hidden="true"
                    />
                </div>

                <h2 className="mt-6 text-3xl font-bold text-secondary">
                    Check your email
                </h2>

                <p className="mt-3 leading-relaxed text-muted">
                    If an account exists with the provided email address, a
                    password reset link will be sent.
                </p>

                <div className="mt-6 rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                    Demo mode: no actual email has been sent.
                </div>

                <div className="mt-8">
                    <Button
                        variant="secondary"
                        className="w-full"
                        onClick={tryAnotherEmail}
                    >
                        Try another email
                    </Button>
                </div>

                <Link
                    to="/login"
                    className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                    <ArrowLeft size={16} aria-hidden="true" />
                    Back to login
                </Link>
            </div>
        );
    }

    return (
        <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
                <KeyRound
                    size={30}
                    className="text-primary"
                    aria-hidden="true"
                />
            </div>

            <h2 className="mt-6 text-3xl font-bold text-secondary">
                Forgot your password?
            </h2>

            <p className="mt-3 leading-relaxed text-muted">
                Enter your registered email address to request a password reset
                link.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 space-y-5"
                noValidate
            >
                <Input
                    id="email"
                    label="Email address"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    error={errors.email?.message}
                    disabled={isSubmitting}
                    {...register("email")}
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

                    {isSubmitting ? "Sending request..." : "Send Reset Link"}
                </Button>

                {requestError && (
                    <p role="alert" className="text-sm text-red-600">
                        {requestError}
                    </p>
                )}
            </form>

            <Link
                to="/login"
                className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-primary hover:underline"
            >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to login
            </Link>
        </div>
    );
}

export default ForgotPasswordPage;
