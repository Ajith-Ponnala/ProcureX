import { useState } from "react";

import { AuthContext } from "./AuthContext";
import * as authService from "../services/authService";

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const isAuthenticated = user !== null;

    async function login(credentials) {
        const response = await authService.login(credentials);

        setUser(response.user);

        return response.user;
    }

    async function logout() {
        await authService.logout();

        setUser(null);
    }

    const value = {
        user,
        isAuthenticated,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}

export default AuthProvider;
