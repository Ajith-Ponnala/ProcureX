function FormSection({ icon: Icon, title, description, children }) {
    return (
        <fieldset className="min-w-0">
            <legend className="w-full">
                <span className="flex items-center gap-3">
                    {Icon && (
                        <span className="rounded-lg bg-blue-50 p-2.5">
                            <Icon
                                size={22}
                                className="text-primary"
                                aria-hidden="true"
                            />
                        </span>
                    )}

                    <span className="text-lg font-semibold text-secondary">
                        {title}
                    </span>
                </span>
            </legend>

            {description && (
                <p className="mt-2 text-sm text-muted">{description}</p>
            )}

            <div className="mt-5 space-y-5">{children}</div>
        </fieldset>
    );
}

export default FormSection;
