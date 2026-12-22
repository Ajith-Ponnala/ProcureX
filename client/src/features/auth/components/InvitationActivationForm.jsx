import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailCheck, ArrowRight } from "lucide-react";

import Input from "../../../components/ui/Input";
import PasswordInput from "../../../components/ui/PasswordInput";
import Button from "../../../components/ui/Button";

import { ROLE_LABELS } from "../../../constants/roles";
import { acceptInvitationSchema } from "../validation/acceptInvitationSchema";

function InvitationActivationForm({ invitation }) {
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(acceptInvitationSchema),

        defaultValues: {
            fullName: "",
            password: "",
            confirmPassword: "",
        },
    });

    const invitationDetails = [
        {
            label: "Organization",
            value: invitation.organizationName,
        },
        {
            label: "Email address",
            value: invitation.email,
        },
        {
            label: "Department",
            value: invitation.department,
        },
        {
            label: "Assigned role",
            value: ROLE_LABELS[invitation.role],
        },
    ];

    function onSubmit() {
        setMessage(
            "Activation form validated successfully. Backend connection is pending.",
        );
    }

    return (
        <div>
            <div
                className="flex h-12 w-12 items-center justify-center
                           rounded-xl bg-blue-50"
            >
                <MailCheck
                    size={26}
                    className="text-primary"
                    aria-hidden="true"
                />
            </div>

            <h2 className="mt-5 text-3xl font-bold text-secondary">
                You're invited!
            </h2>

            <p className="mt-2 leading-relaxed text-muted">
                Activate your account to join {invitation.organizationName}.
            </p>

            <dl className="mt-6 space-y-4 rounded-xl border border-border bg-background p-5">
                {invitationDetails.map((detail) => (
                    <div key={detail.label}>
                        <dt className="text-xs text-muted">{detail.label}</dt>

                        <dd className="mt-1 text-sm font-medium text-secondary">
                            {detail.value}
                        </dd>
                    </div>
                ))}
            </dl>

            <form
                onSubmit={handleSubmit(onSubmit)}
                onChange={() => setMessage("")}
                className="mt-8 space-y-5"
                noValidate
            >
                <Input
                    id="fullName"
                    label="Full name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    error={errors.fullName?.message}
                    {...register("fullName")}
                />

                <PasswordInput
                    id="password"
                    label="Password"
                    placeholder="Create your password"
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
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    error={errors.confirmPassword?.message}
                    {...register("confirmPassword")}
                />

                <Button type="submit" className="w-full">
                    Activate Account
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

            <p className="mt-8 text-center text-sm text-muted">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="font-medium text-primary hover:underline"
                >
                    Sign in
                </Link>
            </p>
        </div>
    );
}

export default InvitationActivationForm;
