"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  verifyEmployeeFromThirdParty,
  d1Store,
  D1Employee,
  ROLE_PERMISSIONS,
  D1Role,
} from "./supertokens/d1-auth";

export type UserRole = "Super Admin" | "Tech Lead" | "Project Manager" | "Senior Engineer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
  provider: "google" | "github" | "microsoft" | "sso" | "session";
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithOAuth: (
    provider: "google" | "github" | "microsoft" | "sso",
    email: string
  ) => Promise<{ success: boolean; errorTitle?: string; errorMessage?: string }>;
  logout: () => void;
  switchAccount: (email: string) => Promise<boolean>;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("blankon_ims_user");
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        document.cookie = `blankon_ims_session=active_${parsed.id}; path=/; max-age=86400; SameSite=Lax`;
      } else {
        // Inisialisasi awal dengan akun default Super Admin (Pras Tio) dari D1
        const employees = d1Store.getEmployees();
        const defaultEmp = employees[0];
        if (defaultEmp) {
          const roleData = ROLE_PERMISSIONS[defaultEmp.role];
          const initialUser: User = {
            id: defaultEmp.id,
            name: defaultEmp.name,
            email: defaultEmp.email,
            role: defaultEmp.role,
            avatar: defaultEmp.avatar_url || "/foto-prastio.jpg",
            department: defaultEmp.department,
            provider: "google",
            permissions: roleData?.permissions || [],
          };
          setUser(initialUser);
          localStorage.setItem("blankon_ims_user", JSON.stringify(initialUser));
          document.cookie = `blankon_ims_session=active_${initialUser.id}; path=/; max-age=86400; SameSite=Lax`;
        }
      }
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginWithOAuth = async (
    provider: "google" | "github" | "microsoft" | "sso",
    email: string
  ) => {
    setIsLoading(true);
    // Simulasi latency handshake OAuth SuperTokens
    await new Promise((res) => setTimeout(res, 600));

    // Validasi ketat terhadap Cloudflare D1 (No-Registration Enforcement)
    const result = await verifyEmployeeFromThirdParty(email, provider);

    if (!result.success || !result.employee) {
      setIsLoading(false);
      return {
        success: false,
        errorTitle: result.errorTitle,
        errorMessage: result.errorMessage,
      };
    }

    const emp = result.employee;
    const permissions = result.roleData?.permissions || [];

    const authenticatedUser: User = {
      id: emp.id,
      name: emp.name,
      email: emp.email,
      role: emp.role,
      avatar: emp.avatar_url || "/BlankOn Logo.svg",
      department: emp.department,
      provider,
      permissions,
    };

    setUser(authenticatedUser);
    localStorage.setItem("blankon_ims_user", JSON.stringify(authenticatedUser));
    document.cookie = `blankon_ims_session=active_${authenticatedUser.id}; path=/; max-age=86400; SameSite=Lax`;
    setIsLoading(false);
    router.push("/");

    return { success: true };
  };

  const switchAccount = async (email: string) => {
    const employees = d1Store.getEmployees();
    const target = employees.find((e) => e.email.toLowerCase() === email.toLowerCase());
    if (!target) return false;

    const roleData = ROLE_PERMISSIONS[target.role];
    const newUser: User = {
      id: target.id,
      name: target.name,
      email: target.email,
      role: target.role,
      avatar: target.avatar_url || "/BlankOn Logo.svg",
      department: target.department,
      provider: "google",
      permissions: roleData?.permissions || [],
    };

    setUser(newUser);
    localStorage.setItem("blankon_ims_user", JSON.stringify(newUser));
    document.cookie = `blankon_ims_session=active_${newUser.id}; path=/; max-age=86400; SameSite=Lax`;
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("blankon_ims_user");
    document.cookie = "blankon_ims_session=; path=/; max-age=0; SameSite=Lax";
    router.push("/login");
  };

  const hasPermission = (permission: string) => {
    if (!user) return false;
    if (user.permissions.includes("all:read") || user.permissions.includes("all:write")) return true;
    return user.permissions.includes(permission);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        loginWithOAuth,
        logout,
        switchAccount,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
