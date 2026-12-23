import { useState } from "react";

import { AuthContext } from "./AuthContext";
import * as authService from "../services/authService";

import { getAvailableWorkspaces } from "../utils/workspaceUtils";

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const [activeWorkspaceId, setActiveWorkspaceId] = useState(null);

    const isAuthenticated = user !== null;

    const workspaces = getAvailableWorkspaces(user);

    const activeWorkspace =
        workspaces.find((workspace) => workspace.id === activeWorkspaceId) ??
        null;

    async function login(credentials) {
        const response = await authService.login(credentials);

        const availableWorkspaces = getAvailableWorkspaces(response.user);

        setUser(response.user);

        if (availableWorkspaces.length === 1) {
            setActiveWorkspaceId(availableWorkspaces[0].id);
        } else {
            setActiveWorkspaceId(null);
        }

        return response.user;
    }

    function selectWorkspace(workspaceId) {
        const workspace = workspaces.find((item) => item.id === workspaceId);

        if (!workspace) {
            throw new Error("Invalid workspace selection");
        }

        setActiveWorkspaceId(workspace.id);

        return workspace;
    }

    function clearWorkspace() {
        setActiveWorkspaceId(null);
    }

    async function logout() {
        await authService.logout();

        setUser(null);
        setActiveWorkspaceId(null);
    }

    const value = {
        user,
        isAuthenticated,

        workspaces,
        activeWorkspace,

        login,
        logout,
        selectWorkspace,
        clearWorkspace,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}

export default AuthProvider;
