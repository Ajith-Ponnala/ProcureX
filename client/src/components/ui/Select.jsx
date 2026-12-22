import { ChevronDown } from "lucide-react";

function Select({
    label,
    id,
    options = [],
    placeholder = "Select an option",
    error,
    className = "",
    ...props
}) {
    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="mb-2 block text-sm font-medium text-secondary"
                >
                    {label}
                </label>
            )}

            <div className="relative">
                <select
                    {...props}
                    id={id}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={`w-full appearance-none rounded-lg border
                        bg-white px-4 py-3 pr-10 text-sm text-secondary
                        outline-none transition-colors
                        focus:border-primary focus:ring-2 focus:ring-blue-100
                        disabled:cursor-not-allowed disabled:bg-slate-100
                        ${error ? "border-red-500" : "border-border"}
                        ${className}`}
                >
                    <option value="" disabled>
                        {placeholder}
                    </option>

                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3
                               top-1/2 -translate-y-1/2 text-muted"
                />
            </div>

            {error && (
                <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

export default Select;
