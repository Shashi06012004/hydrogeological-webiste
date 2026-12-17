import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Lock } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid administrator email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export function AdminLoginPage() {
  const { admin, login } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  const onSubmit = async (values) => {
    setServerError("");
    try {
      await login(values.email, values.password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setServerError(err.message || "Invalid login credentials");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#070B12] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-900/10 bg-white p-8 shadow-elevated">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1220] text-[#38BDF8]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M12 3v6m0 0-3-2.5M12 9l3-2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 14c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
              <path d="M4 19c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h1 className="font-display text-lg font-medium text-[#111827]">Admin portal login</h1>
            <p className="text-xs text-[#6B7487]">{settings.businessName}</p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#4B5565]">
          Authorized personnel only. Sign in with your administrator email and password to manage
          enquiries, services, equipment, gallery media, and settings.
        </p>

        {serverError && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-medium text-[#4B5565]">
              Email address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              placeholder="admin@example.com"
              className="input-field mt-1.5"
              {...register("email")}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-medium text-[#4B5565]">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              className="input-field mt-1.5"
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} /> Signing in
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" strokeWidth={1.5} /> Sign in to dashboard
              </>
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-900/[0.06] pt-4 text-center">
          <Link to="/" className="text-xs font-medium text-[#0E6BA8] hover:underline">
            &larr; Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
