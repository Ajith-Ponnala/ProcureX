import { LoaderCircle } from "lucide-react";

function LoadingSpinner({ message = "Loading..." }) {
    return (
        <div
            role="status"
            className="flex flex-col items-center justify-center gap-4 py-16"
        >
            <LoaderCircle
                size={36}
                className="animate-spin text-primary"
                aria-hidden="true"
            />

            <p className="text-sm text-muted">{message}</p>
        </div>
    );
}

export default LoadingSpinner;
