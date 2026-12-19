import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute() {
  const { admin, isLoading, hasChecked, refreshSession } = useAuth();

  useEffect(() => {
    if (!admin && !hasChecked && !isLoading) {
      refreshSession();
    }
  }, [admin, hasChecked, isLoading, refreshSession]);

  if (isLoading || (!admin && !hasChecked)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F2F7F6] text-[#38535B]">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#0B6E87]" />
        Verifying admin session...
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
