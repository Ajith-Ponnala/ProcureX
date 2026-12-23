
import { ROLES } from '../constants/roles'

export function getAvailableWorkspaces(user) {
    if (!user) {
        return []
    }

    const workspaces = user.memberships.map(membership => ({
        id: membership.id,
        type: 'ORGANIZATION',

        organizationId: membership.organization.id,
        organizationType: membership.organization.type,

        name: membership.organization.name,
        role: membership.role,
        department: membership.department,
    }))

    if (user.supplierProfile) {
        workspaces.push({
            id: user.supplierProfile.id,
            type: 'SUPPLIER',

            supplierId: user.supplierProfile.id,

            name: user.supplierProfile.businessName,
            role: ROLES.SUPPLIER,
            department: null,
        })
    }

    return workspaces
}
