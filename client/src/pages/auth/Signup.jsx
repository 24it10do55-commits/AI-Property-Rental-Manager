import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiArrowRight,
  FiCamera,
  FiHome,
  FiKey,
  FiEye,
  FiEyeOff,
  FiX,
} from "react-icons/fi";
import { useState } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import BrandLogo from "../../components/BrandLogo";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    bio: "",
    role: "user",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const changeHandler = (e) => {
    let { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const changeImageHandler = (e) => {
    const file = e.target.files[0];

    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Profile Image must be less than 2MB");
      return;
    }

    let allowedFiles = ["image/png", "image/jpg", "image/jpeg", "image/webp"];
    if (!allowedFiles.includes(file.type)) {
      toast.error("Only JPG, JPEG, PNG and WEBP images are allowed");
      return;
    }

    setProfileImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setProfileImage(null);
    setPreview(null);
  };

  const selectRole = (role) => {
    setFormData((prev) => ({ ...prev, role }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = new FormData();

      data.append("fullName", formData.fullName);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("password", formData.password);
      data.append("bio", formData.bio);
      data.append("role", formData.role);

      if (profileImage) {
        data.append("profileImage", profileImage);
      }

      let response = await api.post("/users/signup", data);

      toast.success(response?.data?.msg || "Signup Successfull");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        bio: "",
        role: "user",
      });
      setProfileImage(null);
      setPreview(null);

      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Signup Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-12">
        {/* Left Architectural Showcase */}
        <div className="relative hidden overflow-hidden bg-[#0F172A] lg:col-span-5 lg:flex">
          <div className="auth-grid-bg absolute inset-0" />
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background:
                "radial-gradient(circle at 80% 18%, rgba(15, 118, 110, 0.36), transparent 48%), radial-gradient(circle at 18% 85%, rgba(56, 189, 248, 0.14), transparent 45%)",
            }}
          />

          <div className="relative z-10 flex w-full flex-col justify-between p-12">
            <div>
              <BrandLogo dark subtitle="AI Property Rental Manager" />

              <div className="mt-16 max-w-md">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-500/10 px-3.5 py-1.5 text-xs font-medium text-teal-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                  Join the Platform
                </div>

                <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-white">
                  List, browse, or rent — all in one place.
                </h1>

                <p className="mt-5 text-[15px] leading-7 text-slate-300">
                  Create an account tailored to your goal. Find your next home
                  with AI recommendations or publish properties and manage tenant
                  requests effortlessly.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <FiHome size={18} className="text-teal-300" />
                <p className="mt-3 text-sm font-semibold text-white">For Renters</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Smart AI filters, instant summaries & request tracking.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <FiKey size={18} className="text-teal-300" />
                <p className="mt-3 text-sm font-semibold text-white">For Owners</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  AI-written listings, photo uploads & quick approvals.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col items-center justify-center px-5 py-10 sm:px-8 lg:col-span-7">
          <div className="w-full max-w-[520px]">
            <div className="mb-7 flex justify-center lg:hidden">
              <BrandLogo subtitle="AI Property Rental Manager" />
            </div>

            <div className="card-surface rounded-2xl p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Get started
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
                  Create your account
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  Choose your role and set up your profile in seconds.
                </p>
              </div>

              <form className="space-y-4" onSubmit={submitHandler}>
                {/* Role Selection */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-700">
                    I want to
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => selectRole("user")}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        formData.role === "user"
                          ? "border-teal-600 bg-teal-50/70 ring-2 ring-teal-600/15"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          formData.role === "user"
                            ? "bg-teal-700 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <FiHome size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-900">
                          Rent a Property
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          Renter account
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => selectRole("owner")}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        formData.role === "owner"
                          ? "border-teal-600 bg-teal-50/70 ring-2 ring-teal-600/15"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          formData.role === "owner"
                            ? "bg-teal-700 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <FiKey size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-900">
                          List Properties
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          Owner account
                        </span>
                      </span>
                    </button>
                  </div>
                </div>

                {/* Profile Image Upload */}
                <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-white text-slate-400">
                    {preview ? (
                      <>
                        <img
                          src={preview}
                          alt="Profile preview"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={removeImage}
                          className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900"
                          aria-label="Remove image"
                        >
                          <FiX size={11} />
                        </button>
                      </>
                    ) : (
                      <FiCamera size={20} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <input
                      id="profileImage"
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      className="hidden"
                      onChange={changeImageHandler}
                    />
                    <label
                      htmlFor="profileImage"
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-teal-700 transition hover:text-teal-800"
                    >
                      {preview ? "Change profile photo" : "Upload profile photo"}
                    </label>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Optional · JPG, PNG or WEBP up to 2MB
                    </p>
                  </div>
                </div>

                {/* Full Name + Phone */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Full name
                    </label>
                    <div className="relative">
                      <FiUser
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="signup-name"
                        type="text"
                        placeholder="Aarav Sharma"
                        className="input-field py-2.5 pl-10 pr-3.5"
                        value={formData.fullName}
                        name="fullName"
                        onChange={changeHandler}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-phone"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Phone number
                    </label>
                    <div className="relative">
                      <FiPhone
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="signup-phone"
                        type="tel"
                        placeholder="9876543210"
                        className="input-field py-2.5 pl-10 pr-3.5"
                        value={formData.phone}
                        name="phone"
                        onChange={changeHandler}
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="signup-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <FiMail
                      size={15}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="signup-email"
                      type="email"
                      placeholder="you@example.com"
                      className="input-field py-2.5 pl-10 pr-4"
                      value={formData.email}
                      name="email"
                      onChange={changeHandler}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="signup-password"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <FiLock
                      size={15}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      className="input-field py-2.5 pl-10 pr-11"
                      value={formData.password}
                      name="password"
                      onChange={changeHandler}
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
                </div>

                {/* Bio */}
                <div>
                  <label
                    htmlFor="signup-bio"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Short bio{" "}
                    <span className="font-normal text-slate-400">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="signup-bio"
                    rows="2"
                    placeholder="Tell us a little about yourself..."
                    className="input-field resize-none px-3.5 py-2.5"
                    value={formData.bio}
                    name="bio"
                    onChange={changeHandler}
                  />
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
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <FiArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-teal-700 transition hover:text-teal-800 hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
