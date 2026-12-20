function FeatureCard({ icon: Icon, title, description }) {
    return (
        <article
            className="rounded-xl border border-border bg-white p-6
                       transition-shadow duration-300 hover:shadow-lg"
        >
            <div
                className="flex h-12 w-12 items-center justify-center
                           rounded-lg bg-blue-50"
            >
                <Icon size={24} className="text-primary" aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-xl font-semibold text-secondary">
                {title}
            </h3>

            <p className="mt-3 leading-relaxed text-muted">{description}</p>
        </article>
    );
}

export default FeatureCard;
