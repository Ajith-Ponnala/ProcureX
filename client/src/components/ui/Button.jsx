
function Button({
    children,
    variant = 'primary',
    type = 'button',
    onClick,
    disabled = false
}) {
    const baseStyles =
        'inline-flex items-center justify-center gap-2 ' +
        'px-6 py-3 rounded-lg font-medium transition-colors ' +
        'disabled:opacity-50 disabled:cursor-not-allowed ' +
        'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
        'focus-visible:outline-primary'

    const variants = {
        primary: 'bg-primary text-white hover:bg-primary-dark',

        secondary: 'bg-white text-secondary border border-border hover:bg-slate-100',

        danger: 'bg-red-600 text-white hover:bg-red-700'
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant] || variants.primary}`}
        >
            {children}
        </button>
    )
}

export default Button
