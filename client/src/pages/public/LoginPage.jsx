import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ArrowRight, LoaderCircle } from "lucide-react";

import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";

import { useAuth } from "../../hooks/useAuth";
import { loginSchema } from "../../features/auth/validation/loginSchema";

import { getAvailableWorkspaces } from "../../utils/workspaceUtils";

function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [loginError, setLoginError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),

        defaultValues: {
            email: "",
            password: "",
        },
    });

    async function onSubmit(data) {
        setLoginError("");

        try {
            const authenticatedUser = await login(data);

            const availableWorkspaces =
                getAvailableWorkspaces(authenticatedUser);

            if (availableWorkspaces.length === 1) {
                navigate("/auth-test", {
                    replace: true,
                });
            } else {
                navigate("/select-workspace", {
                    replace: true,
                });
            }
        } catch {
            setLoginError("Invalid email or password");
        }
    }

    return (
        <div>
            <h2 className="text-3xl font-bold tracking-tight text-secondary">
                Welcome back
            </h2>

            <p className="mt-2 text-muted">Sign in to your ProcureX account.</p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                onChange={() => setLoginError("")}
                className="mt-8 space-y-5"
                noValidate
            >
                <Input
                    id="email"
                    label="Email address"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    disabled={isSubmitting}
                    error={errors.email?.message}
                    {...register("email")}
                />

                <PasswordInput
                    id="password"
                    label="Password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    disabled={isSubmitting}
                    error={errors.password?.message}
                    {...register("password")}
                />

                <div className="flex justify-end">
                    <Link
                        to="/forgot-password"
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        Forgot password?
                    </Link>
                </div>

                {loginError && (
                    <p
                        role="alert"
                        className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                    >
                        {loginError}
                    </p>
                )}

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                                aria-hidden="true"
                            />
                            Signing in...
                        </>
                    ) : (
                        <>
                            Sign in
                            <ArrowRight size={18} aria-hidden="true" />
                        </>
                    )}
                </Button>
            </form>

            <div className="mt-8 border-t border-border pt-6 text-center">
                <p className="text-sm text-muted">New to ProcureX?</p>

                <div className="mt-3 flex flex-wrap justify-center gap-4">
                    <Link
                        to="/register/organization"
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        Register Organization
                    </Link>

                    <Link
                        to="/register/supplier"
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        Become a Supplier
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
