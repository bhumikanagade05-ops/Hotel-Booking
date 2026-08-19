import { createContext, useContext, useEffect, useState } from "react";
import { getFromStorage, saveToStorage } from "../utils/storageUtils";

const AuthContext = createContext(null);
const USERS_KEY = "staySphereUsers";
const SESSION_KEY = "staySphereSession";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getFromStorage(SESSION_KEY, null));

  useEffect(() => {
    if (user) saveToStorage(SESSION_KEY, user);
    else localStorage.removeItem(SESSION_KEY);
  }, [user]);

  const register = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = getFromStorage(USERS_KEY, []);

    if (users.some((item) => item.email === normalizedEmail)) {
      return { ok: false, message: "An account already exists with this email." };
    }

    const newUser = { id: crypto.randomUUID(), name: name.trim(), email: normalizedEmail, password };
    saveToStorage(USERS_KEY, [...users, newUser]);
    const session = { id: newUser.id, name: newUser.name, email: newUser.email };
    setUser(session);
    return { ok: true, user: session };
  };

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = getFromStorage(USERS_KEY, []).find(
      (item) => item.email === normalizedEmail && item.password === password
    );

    if (!account) return { ok: false, message: "Incorrect email or password." };

    const session = { id: account.id, name: account.name, email: account.email };
    setUser(session);
    return { ok: true, user: session };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, register, login, logout, isAuthenticated: Boolean(user) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
