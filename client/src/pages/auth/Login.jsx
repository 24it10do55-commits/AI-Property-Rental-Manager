import { Link, useNavigate } from "react-router-dom";
import {
  FiMail,
  FiLock,
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiShield,
  FiZap,
  FiCheckCircle,
} from "react-icons/fi";
import { useState } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import BrandLogo from "../../components/BrandLogo";

const dashBoardByRole = {
  user: "/user/dashboard",
  owner: "/owner-dashboard",
  admin: "/admin-dashboard",
};

const highlights = [
  {
    Icon: FiZap,
    title: "AI-Assisted Discovery",
    text: "Describe your ideal home in plain English and let smart filters do the work.",
  },
  {
    Icon: FiShield,
    title: "Streamlined Approvals",
    text: "Connect renters and property owners directly with transparent request tracking.",
  },
  {
    Icon: FiCheckCircle,
    title: "Built for Every Role",
    text: "Dedicated portals for renters, owners, and platform administrators.",
  },
];

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const changeHandler = (e) => {
    let { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.email.trim()) next.email = "Email address is required";
    if (!formData.password) next.password = "Password is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const response = await api.post("/users/login", {
        email: formData.email,
        password: formData.password,
      });

      let role = response?.data?.user?.role;

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", role);

      toast.success(response.data.msg || "Login Successfull");

      navigate(dashBoardByRole[role] || "/login");
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-12">
        {/* Left Architectural Showcase Panel */}
        <div className="relative hidden overflow-hidden bg-[#0F172A] lg:col-span-5 lg:flex xl:col-span-6">
          <div className="auth-grid-bg absolute inset-0" />
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background:
                "radial-gradient(circle at 18% 20%, rgba(15, 118, 110, 0.35), transparent 48%), radial-gradient(circle at 85% 88%, rgba(30, 64, 175, 0.18), transparent 45%)",
            }}
          />

          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">
            <div>
              <BrandLogo dark subtitle="AI Property Rental Manager" />

              <div className="mt-16 max-w-md xl:mt-20">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-500/10 px-3.5 py-1.5 text-xs font-medium text-teal-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                  Modern Real Estate Workspace
                </div>

                <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-white xl:text-5xl">
                  Manage rentals with clarity and speed.
                </h1>

                <p className="mt-5 text-[15px] leading-7 text-slate-300">
                  Browse verified listings, leverage AI-powered search & summaries,
                  and manage every rental request from one refined dashboard.
                </p>
              </div>
            </div>

            <div className="mt-12 space-y-4">
              {highlights.map(({ Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xs"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300">
                    <Icon size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col items-center justify-center px-5 py-12 sm:px-8 lg:col-span-7 xl:col-span-6">
          <div className="w-full max-w-[440px]">
            {/* Mobile Brand */}
            <div className="mb-8 flex justify-center lg:hidden">
              <BrandLogo subtitle="AI Property Rental Manager" />
            </div>

            <div className="card-surface rounded-2xl p-7 sm:p-9">
              <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Welcome back
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
                  Sign in to your account
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Enter your credentials to access your rental dashboard.
                </p>
              </div>

              <form className="space-y-5" onSubmit={submitHandler} noValidate>
                {/* Email */}
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <FiMail
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      className={`input-field py-2.5 pl-10 pr-4 ${
                        errors.email ? "border-rose-400 focus:border-rose-500 focus:shadow-[0_0_0_3px_rgba(225,29,72,0.12)]" : ""
                      }`}
                      value={formData.email}
                      onChange={changeHandler}
                      name="email"
                      autoComplete="email"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <FiLock
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className={`input-field py-2.5 pl-10 pr-11 ${
                        errors.password ? "border-rose-400 focus:border-rose-500 focus:shadow-[0_0_0_3px_rgba(225,29,72,0.12)]" : ""
                      }`}
                      value={formData.password}
                      name="password"
                      onChange={changeHandler}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-slate-600"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary group mt-2 w-full py-3"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <FiArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>
              </form>

              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  New here?
                </span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <p className="text-center text-sm text-slate-600">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-teal-700 transition hover:text-teal-800 hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              Secure access for renters, owners, and administrators.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
