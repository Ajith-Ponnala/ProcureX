
import { ROLES } from '../../../constants/roles'

export const mockInvitations = {
    'demo-valid': {
        id: 'inv_001',
        organizationName: 'ABC Technologies',
        email: 'employee@example.com',
        department: 'Information Technology',
        role: ROLES.EMPLOYEE,
        status: 'PENDING',
    },

    'demo-manager': {
        id: 'inv_002',
        organizationName: 'XYZ University',
        email: 'manager@example.com',
        department: 'Administration',
        role: ROLES.DEPARTMENT_MANAGER,
        status: 'PENDING',
    },

    'demo-expired': {
        id: 'inv_003',
        status: 'EXPIRED',
    },

    'demo-used': {
        id: 'inv_004',
        status: 'ACCEPTED',
    },
}
