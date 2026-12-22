function Input({ label, id, error, className = "", ...props }) {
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

            <input
                {...props}
                id={id}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                className={`w-full rounded-lg border bg-white px-4 py-3
                    text-sm text-secondary outline-none transition-colors
                    placeholder:text-slate-400
                    focus:border-primary focus:ring-2 focus:ring-blue-100
                    disabled:cursor-not-allowed disabled:bg-slate-100
                    ${error ? "border-red-500" : "border-border"}
                    ${className}`}
            />

            {error && (
                <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

export default Input;
