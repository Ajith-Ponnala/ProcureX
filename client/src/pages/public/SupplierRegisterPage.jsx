import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    Building2,
    UserRound,
    LockKeyhole,
    ArrowRight,
    Info,
} from "lucide-react";

import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import FormSection from "../../components/ui/FormSection";

import { SUPPLIER_CATEGORY_OPTIONS } from "../../constants/supplier";

import { supplierRegisterSchema } from "../../features/auth/validation/supplierRegisterSchema";

function SupplierRegisterPage() {
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(supplierRegisterSchema),

        defaultValues: {
            businessName: "",
            category: "",
            businessEmail: "",
            businessPhone: "",
            gstin: "",
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    function onSubmit() {
        setMessage(
            "Supplier registration form validated successfully. Backend connection is pending.",
        );
    }

    return (
        <div>
            <h2 className="text-3xl font-bold tracking-tight text-secondary">
                Become a supplier
            </h2>

            <p className="mt-2 leading-relaxed text-muted">
                Connect with organizations and participate in procurement
                opportunities.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-lg bg-blue-50 p-4">
                <Info
                    size={20}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                />

                <p className="text-sm leading-relaxed text-blue-800">
                    After registration, organizations must verify your supplier
                    profile before you can participate in their RFQs.
                </p>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                onChange={() => setMessage("")}
                className="mt-8 space-y-8"
                noValidate
            >
                <FormSection
                    icon={Building2}
                    title="Business Information"
                    description="Tell us about your business."
                >
                    <Input
                        id="businessName"
                        label="Business name"
                        placeholder="e.g. Tech Solutions Pvt. Ltd."
                        autoComplete="organization"
                        error={errors.businessName?.message}
                        {...register("businessName")}
                    />

                    <Select
                        id="category"
                        label="Business category"
                        placeholder="Select business category"
                        options={SUPPLIER_CATEGORY_OPTIONS}
                        error={errors.category?.message}
                        {...register("category")}
                    />

                    <Input
                        id="businessEmail"
                        label="Business email"
                        type="email"
                        placeholder="sales@example.com"
                        error={errors.businessEmail?.message}
                        {...register("businessEmail")}
                    />

                    <Input
                        id="businessPhone"
                        label="Business phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 9876543210"
                        error={errors.businessPhone?.message}
                        {...register("businessPhone")}
                    />

                    <Input
                        id="gstin"
                        label="GSTIN (optional)"
                        placeholder="Enter 15-character GSTIN"
                        className="uppercase placeholder:normal-case"
                        error={errors.gstin?.message}
                        {...register("gstin")}
                    />
                </FormSection>

                <hr className="border-border" />

                <FormSection
                    icon={UserRound}
                    title="Account Owner Information"
                    description="Create your supplier account."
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
                        label="Email address"
                        type="email"
                        placeholder="owner@example.com"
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
                    Create Supplier Account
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
                    Registering an organization?{" "}
                    <Link
                        to="/register/organization"
                        className="font-medium text-primary hover:underline"
                    >
                        Register Organization
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default SupplierRegisterPage;
