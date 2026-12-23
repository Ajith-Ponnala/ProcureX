
import { ROLES } from './roles'

export const DASHBOARD_PATHS = {
    [ROLES.ORG_ADMIN]: '/app/admin/dashboard',

    [ROLES.EMPLOYEE]: '/app/employee/dashboard',

    [ROLES.DEPARTMENT_MANAGER]: '/app/manager/dashboard',

    [ROLES.PROCUREMENT_OFFICER]: '/app/procurement/dashboard',

    [ROLES.FINANCE_OFFICER]: '/app/finance/dashboard',

    [ROLES.SUPPLIER]: '/app/supplier/dashboard',
}
