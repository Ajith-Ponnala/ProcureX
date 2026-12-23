
import { ROLES } from '../../../constants/roles'

const organization = {
    id: 'org_001',
    name: 'ABC Technologies',
    type: 'COMPANY',
}

export const MOCK_PASSWORD = 'ProcureDemo@123'

export const mockUsers = [
    {
        id: 'user_001',
        fullName: 'Demo Administrator',
        email: 'admin@example.com',
        memberships: [
            {
                id: 'mem_001',
                organization,
                role: ROLES.ORG_ADMIN,
                department: null,
            },
        ],
    },

    
    {
        id: 'user_002',
        fullName: 'Demo Employee',
        email: 'employee@example.com',

        memberships: [
            {
                id: 'mem_002',
                organization,
                role: ROLES.EMPLOYEE,
                department: 'Information Technology',
            },

            {
                id: 'mem_007',

                organization: {
                    id: 'org_002',
                    name: 'XYZ University',
                    type: 'EDUCATIONAL_INSTITUTION',
                },

                role: ROLES.DEPARTMENT_MANAGER,
                department: 'Administration',
            },
        ],
    },


    {
        id: 'user_003',
        fullName: 'Demo Manager',
        email: 'manager@example.com',
        memberships: [
            {
                id: 'mem_003',
                organization,
                role: ROLES.DEPARTMENT_MANAGER,
                department: 'Information Technology',
            },
        ],
    },

    {
        id: 'user_004',
        fullName: 'Demo Procurement Officer',
        email: 'procurement@example.com',
        memberships: [
            {
                id: 'mem_004',
                organization,
                role: ROLES.PROCUREMENT_OFFICER,
                department: 'Procurement',
            },
        ],
    },

    {
        id: 'user_005',
        fullName: 'Demo Finance Officer',
        email: 'finance@example.com',
        memberships: [
            {
                id: 'mem_005',
                organization,
                role: ROLES.FINANCE_OFFICER,
                department: 'Finance',
            },
        ],
    },

    {
        id: 'user_006',
        fullName: 'Demo Supplier',
        email: 'supplier@example.com',
        memberships: [],
        supplierProfile: {
            id: 'sup_001',
            businessName: 'Tech Solutions Pvt. Ltd.',
        },
    },
]
