import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";  
import axios from "axios";
import { useRouter } from "next/router";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refetchUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // const [user, setUser] = useState<User | null>(null);
  // const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refetchUser = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/auth/me`, {
        withCredentials: true,
      });
      setUser(response.data);
    } catch (err) {
      // Silent catch: User just isn't logged in yet on app boot
      setUser(null);
    } 
  };

  useEffect(() => { refetchUser().finally(() => setLoading(false));}, []);

  // Inside your AuthProvider state tracking:
const [user, setUser] = useState<any>(null);
const [loading, setLoading] = useState<boolean>(true); // Initializing as true

const login = async (email: string, password: string) => {
  try {
    setLoading(true); // 🌟 Lock the guard before sending the request
    
    const res = await axios.post(
      `${apiUrl}/api/auth/login`, 
      { email, password }, 
      { withCredentials: true }
    );
    
    setUser(res.data.user);  
  } catch (err) {
    setUser(null); 
    throw err; 
  } finally {
    setLoading(false); // Unlock the guard only after state adjustments resolve
  }
};
  
  const logout = async () => {
    try {
      const res = await axios.post(
        `${apiUrl}/api/auth/logout`,
        {},
        { withCredentials: true },
      ); 
    } catch (err) { 
    } finally {
      setUser(null);
      router.push("/login");
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refetchUser }}>
      {!loading ? (
        children
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <p>Loading application...</p>
        </div>
      )}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};