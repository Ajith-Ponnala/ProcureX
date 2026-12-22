import { Link } from "react-router-dom";

import { Clock, ShieldAlert, MailCheck, AlertCircle } from "lucide-react";

const statusDetails = {
    INVALID: {
        icon: ShieldAlert,
        title: "Invalid invitation",
        description:
            "This invitation link is missing or invalid. Contact your organization administrator.",
    },

    EXPIRED: {
        icon: Clock,
        title: "Invitation expired",
        description:
            "This invitation has expired. Ask your organization administrator to send a new one.",
    },

    ACCEPTED: {
        icon: MailCheck,
        title: "Invitation already used",
        description:
            "This invitation has already been accepted. Sign in if your account is active.",
    },

    ERROR: {
        icon: AlertCircle,
        title: "Something went wrong",
        description:
            "We could not validate your invitation. Please try again later.",
    },
};

function InvitationStatus({ status }) {
    const details = statusDetails[status] || statusDetails.ERROR;

    const Icon = details.icon;

    return (
        <div className="py-10 text-center">
            <div
                className="mx-auto flex h-16 w-16 items-center
                           justify-center rounded-full bg-red-50"
            >
                <Icon size={32} className="text-red-600" aria-hidden="true" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-secondary">
                {details.title}
            </h2>

            <p className="mt-3 leading-relaxed text-muted">
                {details.description}
            </p>

            <Link
                to="/login"
                className="mt-8 inline-flex rounded-lg bg-primary
                           px-6 py-3 font-medium text-white
                           hover:bg-primary-dark"
            >
                Back to login
            </Link>
        </div>
    );
}

export default InvitationStatus;
