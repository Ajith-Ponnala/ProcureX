
const mockResetTokens = new Map([
    ['demo-reset-valid', 'VALID'],
    ['demo-reset-expired', 'EXPIRED'],
    ['demo-reset-used', 'USED'],
])

function delay(milliseconds = 700) {
    return new Promise(resolve => {
        setTimeout(resolve, milliseconds)
    })
}

export async function requestPasswordReset() {
    await delay()

    return {
        success: true,
    }
}

export async function validateResetToken(token) {
    await delay()

    return {
        status: mockResetTokens.get(token) ?? 'INVALID',
    }
}

export async function resetPassword(token) {
    await delay()

    const status = mockResetTokens.get(token) ?? 'INVALID'

    if (status !== 'VALID') {
        return {
            success: false,
            status,
        }
    }

    mockResetTokens.set(token, 'USED')

    return {
        success: true,
    }
}
