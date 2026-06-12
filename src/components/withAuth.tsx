import { useAuth } from "@/context/AuthContext"; // Adjust path to your AuthContext
import { useRouter } from "next/router";         // 🌟 Use next/router for Pages Router
import { useEffect } from "react";

export function withAuth<P extends object>(Component: React.ComponentType<P>) {

  return function ProtectedComponent(props: P) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      // If auth check finishes and no user session exists, send to login
      if (!loading && !user) {
        router.push("/login");
      }
    }, [user, loading, router]); 

    if (loading || !user) {
      return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
          <p>Verifying session security...</p>
        </div>
      );
    }
 
    return <Component {...props} />;
  };
}