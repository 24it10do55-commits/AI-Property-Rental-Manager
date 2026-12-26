import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  FiHome,
  FiSearch,
  FiFileText,
  FiPlusSquare,
  FiInbox,
  FiUsers,
  FiGrid,
  FiBarChart2,
  FiLogOut,
  FiMenu,
  FiUser,
  FiX,
  FiZap,
  FiTag,
} from "react-icons/fi";
import { toast } from "react-toastify";
import BrandLogo from "./BrandLogo";

export const navLinksByRole = {
  user: [
    { name: "Dashboard", path: "/user/dashboard", icon: FiHome },
    { name: "Browse Properties", path: "/user/properties", icon: FiSearch },
    { name: "AI Recommended", path: "/user/recommended", icon: FiZap },
    { name: "My Requests", path: "/user/requests", icon: FiFileText },
  ],
  owner: [
    { name: "Dashboard", path: "/owner-dashboard", icon: FiHome },
    { name: "My Properties", path: "/owner/properties", icon: FiGrid },
    { name: "Add Property", path: "/owner/properties/add", icon: FiPlusSquare },
    { name: "Rental Requests", path: "/owner/requests", icon: FiInbox },
  ],
  admin: [
    { name: "Dashboard", path: "/admin-dashboard", icon: FiHome },
    { name: "Users", path: "/admin/users", icon: FiUsers },
    { name: "Categories", path: "/admin/categories", icon: FiTag },
    { name: "Properties", path: "/admin/properties", icon: FiGrid },
    { name: "Analytics", path: "/admin/analytics", icon: FiBarChart2 },
  ],
};

const roleLabels = {
  user: "Renter Portal",
  owner: "Owner Console",
  admin: "Admin Workspace",
};

const AppLayout = ({ children, maxWidth = "max-w-7xl" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("role") || "user";
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navLinks = navLinksByRole[role] || [];
  const profilePath =
    role === "user"
      ? "/user/profile"
      : role === "owner"
        ? "/owner/profile"
        : "/admin/profile";

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const activeNav =
    navLinks.find(
      (link) =>
        location.pathname === link.path ||
        (link.path !== "/user/dashboard" &&
          link.path !== "/owner-dashboard" &&
          link.path !== "/admin-dashboard" &&
          location.pathname.startsWith(link.path)),
    ) || (location.pathname === profilePath ? { name: "My Profile" } : null);

  const SidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
        <NavLink to={navLinks[0]?.path || "/"} className="min-w-0">
          <BrandLogo subtitle={roleLabels[role] || `${role} Panel`} />
        </NavLink>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:hidden"
          aria-label="Close navigation menu"
        >
          <FiX size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3.5 py-5" aria-label="Main navigation">
        <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Menu
        </p>
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isExactDashboard =
            link.path === "/user/dashboard" ||
            link.path === "/owner-dashboard" ||
            link.path === "/admin-dashboard";

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={isExactDashboard || link.path === "/owner/properties"}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-all ${
                  isActive
                    ? "bg-teal-50 text-teal-800 shadow-[inset_0_0_0_1px_rgba(15,118,110,0.12)]"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-teal-700" />
                  )}
                  <Icon
                    size={17}
                    className={
                      isActive
                        ? "text-teal-700"
                        : "text-slate-400 transition-colors group-hover:text-slate-700"
                    }
                  />
                  <span className="truncate">{link.name}</span>
                </>
              )}
            </NavLink>
          );
        })}

        <div className="pt-5">
          <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Account
          </p>
          <NavLink
            to={profilePath}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-all ${
                isActive
                  ? "bg-teal-50 text-teal-800 shadow-[inset_0_0_0_1px_rgba(15,118,110,0.12)]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-teal-700" />
                )}
                <FiUser
                  size={17}
                  className={
                    isActive
                      ? "text-teal-700"
                      : "text-slate-400 transition-colors group-hover:text-slate-700"
                  }
                />
                <span>My Profile</span>
              </>
            )}
          </NavLink>
        </div>
      </nav>

      {/* Bottom logout */}
      <div className="border-t border-slate-100 p-3.5">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-slate-600 transition hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
        >
          <FiLogOut size={17} className="text-slate-400" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200/80 bg-white lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="h-full w-72 max-w-[82vw] border-r border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 lg:hidden"
              aria-label="Open navigation menu"
            >
              <FiMenu size={18} />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden text-slate-400 sm:inline capitalize">
                {roleLabels[role] || role}
              </span>
              <span className="hidden text-slate-300 sm:inline">/</span>
              <span className="truncate font-medium text-slate-800">
                {activeNav?.name || "Property Rental Manager"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-full border border-teal-200/80 bg-teal-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-teal-800 sm:inline-flex">
              {role}
            </span>

            <button
              type="button"
              onClick={() => navigate(profilePath)}
              className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
              title="Open Profile"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-900 text-white">
                <FiUser size={13} />
              </span>
              <span className="hidden sm:inline text-xs font-semibold">Profile</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 sm:flex cursor-pointer"
              title="Sign out"
              aria-label="Sign out"
            >
              <FiLogOut size={15} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className={`mx-auto w-full flex-1 px-4 py-7 sm:px-6 lg:px-8 ${maxWidth} animate-fade-up`}>
          {children}
        </main>

        {/* Minimal Footer */}
        <footer className="mt-auto border-t border-slate-200/70 bg-white/50">
          <div className={`mx-auto flex flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8 ${maxWidth}`}>
            <p>© {new Date().getFullYear()} PropRental.ai — Property Rental Manager</p>
            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              AI-Powered Rental Workspace
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AppLayout;

