import {
  Briefcase,
  Cpu,
  Droplets,
  ExternalLink,
  FolderKanban,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Settings,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";

const ADMIN_NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { to: "/admin/services", label: "Services", icon: Briefcase },
  { to: "/admin/success-stories", label: "Success stories", icon: Droplets },
  { to: "/admin/equipment", label: "Equipment", icon: Cpu },
  { to: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { to: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { to: "/admin/settings", label: "Business settings", icon: Settings },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-[#F5F7FA]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#070B12]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-white/[0.08] bg-[#06181F] text-[#9EBAC0] transition-transform duration-150 ease-unslop lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/[0.08] px-4">
          <Link to="/admin" className="flex items-center gap-2.5 text-[#EEF0F5]">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0B2B36] text-[#28B8CC]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M12 3v6m0 0-3-2.5M12 9l3-2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 14c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
                <path d="M4 19c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <span className="block truncate font-display text-sm font-medium leading-none">
                Admin console
              </span>
              <span className="mt-1 block truncate text-[11px] leading-none text-[#7A8296]">
                {settings.businessName}
              </span>
            </div>
          </Link>
          <button
            type="button"
            className="rounded-lg p-1 text-[#7A8296] hover:text-[#EEF0F5] lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
          <p className="px-2.5 pb-1.5 text-xs font-medium text-[#7A8296]">Workspace</p>
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-[#0F3A47] text-[#EEF5F6] border border-white/[0.1]"
                    : "text-[#9EBAC0] hover:bg-[#0B2B36] hover:text-[#EEF5F6]"
                }`
              }
            >
              <item.icon className="h-4 w-4 w-5 shrink-0" strokeWidth={1.5} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="space-y-3 border-t border-white/[0.08] p-4">
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex h-9 items-center justify-between rounded-lg border border-white/[0.08] bg-[#111A2E] px-3 text-xs font-medium text-[#EEF0F5] transition-colors hover:border-white/20"
          >
            <span>View public site</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#7A8296]" strokeWidth={1.5} />
          </Link>
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[#EEF0F5]">{admin?.name}</p>
              <p className="truncate text-[11px] text-[#7A8296]">{admin?.email}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              className="rounded-lg p-2 text-[#7A8296] transition-colors hover:bg-[#111A2E] hover:text-[#EEF0F5]"
              aria-label="Log out"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-900/[0.08] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 text-[#111827] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <span className="text-sm font-medium text-[#111827]">
              Groundwater intelligence administration
            </span>
          </div>
          <span className="font-mono text-xs text-[#6B7487] capitalize">
            {admin?.role?.replace("_", " ")}
          </span>
        </header>

        <main className="flex-1 p-6 lg:p-8">
          <div className="mx-auto max-w-[1400px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
