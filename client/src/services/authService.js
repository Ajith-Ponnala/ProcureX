
import {
    mockUsers,
    MOCK_PASSWORD,
} from '../features/auth/mocks/mockUsers'

function delay(milliseconds = 700) {
    return new Promise(resolve => {
        setTimeout(resolve, milliseconds)
    })
}

export async function login({ email, password }) {
    await delay()

    const normalizedEmail = email.trim().toLowerCase()

    const user = mockUsers.find(
        account => account.email === normalizedEmail
    )

    if (!user || password !== MOCK_PASSWORD) {
        throw new Error('Invalid email or password')
    }

    return {
        user: structuredClone(user),
    }
}

export async function logout() {
    await delay(300)

    return {
        success: true,
    }
}
