import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Input from "./Input";

function PasswordInput({ className = "", ...props }) {
    const [isVisible, setIsVisible] = useState(false);

    function toggleVisibility() {
        setIsVisible((previous) => !previous);
    }

    return (
        <div className="relative">
            <Input
                {...props}
                type={isVisible ? "text" : "password"}
                className={`pr-12 ${className}`}
            />

            <button
                type="button"
                onClick={toggleVisibility}
                aria-label={isVisible ? "Hide password" : "Show password"}
                className="absolute right-3 top-9 rounded-md p-1.5
                           text-muted hover:bg-slate-100 hover:text-secondary"
            >
                {isVisible ? (
                    <EyeOff size={20} aria-hidden="true" />
                ) : (
                    <Eye size={20} aria-hidden="true" />
                )}
            </button>
        </div>
    );
}

export default PasswordInput;
