
import { mockInvitations } from '../features/auth/mocks/invitations'

export async function getInvitation(token) {
    await new Promise(resolve => setTimeout(resolve, 700))

    if (!token || !Object.hasOwn(mockInvitations, token)) {
        return {
            status: 'INVALID',
        }
    }

    return { ...mockInvitations[token] }
}
