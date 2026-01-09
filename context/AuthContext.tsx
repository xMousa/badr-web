"use client";

import { createContext, useContext, useState, useEffect } from "react";

type UserRole = "student" | "admin" | null;

interface AuthContextType {
    role: UserRole;
    isAdmin: boolean;
    login: (email: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [role, setRole] = useState<UserRole>(null);

    // Load role from localStorage on mount
    useEffect(() => {
        const savedRole = localStorage.getItem("userRole") as UserRole;
        if (savedRole) setRole(savedRole);
    }, []);

    const login = (email: string) => {
        // Simple logic for simulation: emails with "admin" go to admin dashboard
        const newRole = email.includes("admin") ? "admin" : "student";
        setRole(newRole);
        localStorage.setItem("userRole", newRole);
    };

    const logout = () => {
        setRole(null);
        localStorage.removeItem("userRole");
    };

    return (
        <AuthContext.Provider value={{ role, isAdmin: role === "admin", login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
