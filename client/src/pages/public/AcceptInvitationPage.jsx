import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import LoadingSpinner from "../../components/ui/LoadingSpinner";
import InvitationStatus from "../../features/auth/components/InvitationStatus";
import InvitationActivationForm from "../../features/auth/components/InvitationActivationForm";

import { getInvitation } from "../../services/invitationService";

function AcceptInvitationPage() {
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [result, setResult] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function validateInvitation() {
            try {
                const invitation = await getInvitation(token);

                if (!ignore) {
                    setResult({
                        token,
                        invitation,
                    });
                }
            } catch {
                if (!ignore) {
                    setResult({
                        token,
                        invitation: {
                            status: "ERROR",
                        },
                    });
                }
            }
        }

        validateInvitation();

        return () => {
            ignore = true;
        };
    }, [token]);

    if (!token) {
        return <InvitationStatus status="INVALID" />;
    }

    if (!result || result.token !== token) {
        return <LoadingSpinner message="Validating your invitation..." />;
    }

    const invitation = result.invitation;

    if (invitation.status !== "PENDING") {
        return <InvitationStatus status={invitation.status} />;
    }

    return <InvitationActivationForm key={token} invitation={invitation} />;
}

export default AcceptInvitationPage;
