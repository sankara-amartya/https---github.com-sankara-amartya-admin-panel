import React, { createContext, useContext, useEffect, useState } from "react";
import type { UserProfile } from "../app-types";

// Adding mock functions to bypass Firebase
interface AuthContextType {
  user: any | null; // Using any to accommodate our mock user
  role: "admin" | "teacher" | "student" | null;
  loading: boolean;
  mockLogin: (role: "admin" | "teacher" | "student") => void;
  mockLogout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  loading: true,
  mockLogin: () => {},
  mockLogout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [role, setRole] = useState<"admin" | "teacher" | "student" | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for mock session instead of calling Firebase Auth
    const storedRole = localStorage.getItem("app_role");
    if (storedRole) {
      setUser({ 
        uid: `mock-${storedRole}-123`, 
        email: `${storedRole}@demo.com`,
        displayName: `${storedRole.charAt(0).toUpperCase() + storedRole.slice(1)} User`
      });
      setRole(storedRole as any);
    }
    setLoading(false);
  }, []);

  const mockLogin = (r: "admin" | "teacher" | "student") => {
    localStorage.setItem("app_role", r);
    setUser({ 
      uid: `mock-${r}-123`, 
      email: `${r}@demo.com`,
      displayName: `${r.charAt(0).toUpperCase() + r.slice(1)} User`
    });
    setRole(r);
  };

  const mockLogout = () => {
    localStorage.removeItem("app_role");
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, mockLogin, mockLogout }}>
      {children}
    </AuthContext.Provider>
  );
};
