import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Building2, UserRound, LockKeyhole, ArrowRight } from "lucide-react";

import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import FormSection from "../../components/ui/FormSection";

import { ORGANIZATION_TYPE_OPTIONS } from "../../constants/organization";

import { organizationRegisterSchema } from "../../features/auth/validation/organizationRegisterSchema";

function OrganizationRegisterPage() {
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(organizationRegisterSchema),

        defaultValues: {
            organizationName: "",
            organizationType: "",
            organizationEmail: "",
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    function onSubmit() {
        setMessage(
            "Registration form validated successfully. Backend connection is pending.",
        );
    }

    return (
        <div>
            <h2 className="text-3xl font-bold tracking-tight text-secondary">
                Register your organization
            </h2>

            <p className="mt-2 leading-relaxed text-muted">
                Create your organization's procurement workspace.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                onChange={() => setMessage("")}
                className="mt-8 space-y-8"
                noValidate
            >
                <FormSection
                    icon={Building2}
                    title="Organization Information"
                    description="Tell us about your organization."
                >
                    <Input
                        id="organizationName"
                        label="Organization name"
                        placeholder="e.g. ABC Technologies Pvt. Ltd."
                        autoComplete="organization"
                        error={errors.organizationName?.message}
                        {...register("organizationName")}
                    />

                    <Select
                        id="organizationType"
                        label="Organization type"
                        placeholder="Select organization type"
                        options={ORGANIZATION_TYPE_OPTIONS}
                        error={errors.organizationType?.message}
                        {...register("organizationType")}
                    />

                    <Input
                        id="organizationEmail"
                        label="Organization email"
                        type="email"
                        placeholder="contact@organization.com"
                        error={errors.organizationEmail?.message}
                        {...register("organizationEmail")}
                    />
                </FormSection>

                <hr className="border-border" />

                <FormSection
                    icon={UserRound}
                    title="Administrator Information"
                    description="Create the initial administrator account."
                >
                    <Input
                        id="fullName"
                        label="Full name"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        error={errors.fullName?.message}
                        {...register("fullName")}
                    />

                    <Input
                        id="email"
                        label="Work email"
                        type="email"
                        placeholder="admin@organization.com"
                        autoComplete="email"
                        error={errors.email?.message}
                        {...register("email")}
                    />
                </FormSection>

                <hr className="border-border" />

                <FormSection
                    icon={LockKeyhole}
                    title="Account Security"
                    description="Create a password for your account."
                >
                    <PasswordInput
                        id="password"
                        label="Password"
                        placeholder="Create a password"
                        autoComplete="new-password"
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
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        error={errors.confirmPassword?.message}
                        {...register("confirmPassword")}
                    />
                </FormSection>

                <Button type="submit" className="w-full">
                    Create Organization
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
                <p className="text-sm text-muted">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-medium text-primary hover:underline"
                    >
                        Sign in
                    </Link>
                </p>

                <p className="mt-3 text-sm text-muted">
                    Registering as a supplier?{" "}
                    <Link
                        to="/register/supplier"
                        className="font-medium text-primary hover:underline"
                    >
                        Become a Supplier
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default OrganizationRegisterPage;
