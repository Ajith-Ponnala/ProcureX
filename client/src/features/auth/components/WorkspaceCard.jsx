import { Building2, GraduationCap, Truck, ChevronRight } from "lucide-react";

import { ROLE_LABELS } from "../../../constants/roles";

function WorkspaceCard({ workspace, onSelect }) {
    const isSupplier = workspace.type === "SUPPLIER";

    const isEducational =
        workspace.organizationType === "EDUCATIONAL_INSTITUTION";

    const Icon = isSupplier ? Truck : isEducational ? GraduationCap : Building2;

    const workspaceLabel = isSupplier
        ? "Supplier workspace"
        : isEducational
          ? "Educational Institution"
          : "Company";

    return (
        <button
            type="button"
            onClick={() => onSelect(workspace.id)}
            className="group flex w-full items-center gap-4
                       rounded-xl border border-border bg-white
                       p-5 text-left transition-all
                       hover:border-primary hover:bg-blue-50
                       focus-visible:outline-2
                       focus-visible:outline-primary"
        >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                <Icon size={25} className="text-primary" aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-secondary">
                    {workspace.name}
                </h3>

                <p className="mt-1 text-xs text-muted">{workspaceLabel}</p>

                <p className="mt-2 text-sm font-medium text-primary">
                    {ROLE_LABELS[workspace.role]}
                </p>

                {workspace.department && (
                    <p className="mt-1 text-xs text-muted">
                        {workspace.department}
                    </p>
                )}
            </div>

            <ChevronRight
                size={20}
                className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary"
                aria-hidden="true"
            />
        </button>
    );
}

export default WorkspaceCard;
