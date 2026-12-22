import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";

import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import { loginSchema } from "../../features/auth/validation/loginSchema";

function LoginPage() {
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    function onSubmit() {
        setMessage(
            "Form validated successfully. Authentication is not connected yet.",
        );
    }

    return (
        <div>
            <h2 className="text-3xl font-bold tracking-tight text-secondary">
                Welcome back
            </h2>

            <p className="mt-2 text-muted">Sign in to your ProcureX account.</p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                onChange={() => setMessage("")}
                className="mt-8 space-y-5"
                noValidate
            >
                <Input
                    id="email"
                    label="Email address"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    error={errors.email?.message}
                    {...register("email")}
                />

                <PasswordInput
                    id="password"
                    label="Password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    error={errors.password?.message}
                    {...register("password")}
                />

                <Button type="submit" className="w-full">
                    Sign in
                    <ArrowRight size={18} aria-hidden="true" />
                </Button>

                {message && (
                    <p
                        role="status"
                        className="rounded-lg bg-green-50 p-3 text-sm text-green-700"
                    >
                        {message}
                    </p>
                )}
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
