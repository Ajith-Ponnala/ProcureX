import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function CTASection() {
    return (
        <section className="bg-primary px-6 py-20 text-center">
            <div className="mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                    Ready to transform your procurement?
                </h2>

                <p className="mt-5 text-lg leading-relaxed text-blue-100">
                    Bring your teams, suppliers and financial workflows together
                    in one unified platform.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Link
                        to="/register/organization"
                        className="inline-flex items-center justify-center
                                   gap-2 rounded-lg bg-white px-6 py-3
                                   font-semibold text-primary hover:bg-blue-50"
                    >
                        Register Organization
                        <ArrowRight size={18} aria-hidden="true" />
                    </Link>

                    <Link
                        to="/register/supplier"
                        className="inline-flex items-center justify-center
                                   rounded-lg border border-white px-6 py-3
                                   font-semibold text-white hover:bg-blue-700"
                    >
                        Become a Supplier
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default CTASection;
