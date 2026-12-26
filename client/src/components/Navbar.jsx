import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiLogOut, FiMenu, FiUser, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import BrandLogo from "./BrandLogo";
import { navLinksByRole } from "./AppLayout";

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "user";
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const navLinks = navLinksByRole[role] || [];
  const profilePath =
    role === "user"
      ? "/user/profile"
      : role === "owner"
        ? "/owner/profile"
        : "/admin/profile";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavLink to={navLinks[0]?.path || "/"} className="min-w-0">
          <BrandLogo subtitle={`${role} Panel`} />
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-teal-50 text-teal-800"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={15} />
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 md:flex cursor-pointer"
            onClick={() => navigate(profilePath)}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-900 text-white">
              <FiUser size={13} />
            </span>
            <span>Profile</span>
          </button>

          <button
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 md:flex cursor-pointer"
            title="Logout"
            onClick={handleLogout}
          >
            <FiLogOut size={16} />
          </button>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden">
          <nav className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-teal-50 text-teal-800"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon size={17} />
                  {link.name}
                </NavLink>
              );
            })}
            <button
              onClick={() => {
                setMenuOpen(false);
                navigate(profilePath);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <FiUser size={17} />
              Profile
            </button>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
            >
              <FiLogOut size={17} />
              Logout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
