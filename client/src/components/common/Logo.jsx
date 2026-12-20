
import { PackageCheck } from 'lucide-react'

function Logo() {
    return (
        <div className="inline-flex items-center gap-2.5">

            <div className="flex h-10 w-10 items-center
                            justify-center rounded-lg bg-primary">

                <PackageCheck
                    size={24}
                    className="text-white"
                    strokeWidth={2}
                    aria-hidden="true"
                />

            </div>

            <span className="text-2xl font-bold tracking-tight text-secondary">
                Procure<span className="text-primary">X</span>
            </span>

        </div>
    )
}

export default Logo
