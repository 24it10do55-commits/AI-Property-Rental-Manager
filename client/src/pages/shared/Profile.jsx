import {
  FiUser,
  FiMail,
  FiPhone,
  FiCamera,
  FiLock,
  FiTrash2,
  FiSave,
  FiShield,
} from "react-icons/fi";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api, { imageUrl } from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import StatusBadge from "../../components/StatusBadge";
import ConfirmModal from "../../components/ConfirmModal";

const Profile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    bio: "",
    password: "",
  });

  const [role, setRole] = useState("");
  const [existingImage, setExistingImage] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await api.get("/users/my-profile");
      const user = res.data.user;

      setFormData({
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        bio: user.bio || "",
        password: "",
      });
      setRole(user.role);
      setExistingImage(user.profileImage);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Profile Image must be less than 2MB");
      return;
    }

    setNewImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const data = new FormData();
      data.append("fullName", formData.fullName);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("bio", formData.bio);

      if (formData.password) {
        data.append("password", formData.password);
      }

      if (newImage) {
        data.append("profileImage", newImage);
      }

      const res = await api.put("/users/update", data);
      toast.success(res.data.msg || "Profile Updated Successfully");

      setFormData((prev) => ({ ...prev, password: "" }));
      setExistingImage(res.data.updatedUserProfile.profileImage);
      setNewImage(null);
      setPreview(null);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const confirmDeleteAccount = async () => {
    try {
      setDeleting(true);
      await api.delete("/users/delete");
      toast.success("Account deleted");
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to delete account");
      setDeleting(false);
      setDeleteOpen(false);
    }
  };

  return (
    <AppLayout maxWidth="max-w-4xl">
      <PageHeader
        eyebrow="Account Settings"
        title="My Profile"
        description="Update your personal details, profile photo, and account security."
      />

      {loading ? (
        <div className="space-y-5">
          <div className="card-surface rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="skeleton h-20 w-20 rounded-2xl" />
              <div className="space-y-2">
                <div className="skeleton h-5 w-40 rounded-md" />
                <div className="skeleton h-4 w-56 rounded-md" />
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="skeleton h-11 rounded-xl" />
              <div className="skeleton h-11 rounded-xl" />
              <div className="skeleton h-11 rounded-xl sm:col-span-2" />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <form
            onSubmit={submitHandler}
            className="card-surface overflow-hidden rounded-2xl"
          >
            {/* Header Strip */}
            <div className="flex flex-col gap-5 border-b border-slate-100 bg-slate-50/70 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-400 shadow-xs">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : existingImage ? (
                    <img
                      src={imageUrl(existingImage)}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <FiUser size={30} />
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      {formData.fullName || "Your Name"}
                    </h2>
                    {role && <StatusBadge status={role} withDot />}
                  </div>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {formData.email}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    JPG, PNG or WEBP · max 2MB
                  </p>
                </div>
              </div>

              <div>
                <input
                  id="profileImage"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={changeImageHandler}
                  className="hidden"
                />
                <label
                  htmlFor="profileImage"
                  className="btn-secondary px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  <FiCamera size={14} />
                  Change Photo
                </label>
              </div>
            </div>

            {/* Fields */}
            <div className="space-y-5 p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Full name
                  </label>
                  <div className="relative">
                    <FiUser
                      size={15}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={changeHandler}
                      className="input-field py-2.5 pl-10 pr-4"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Phone number
                  </label>
                  <div className="relative">
                    <FiPhone
                      size={15}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={changeHandler}
                      className="input-field py-2.5 pl-10 pr-4"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Email address
                </label>
                <div className="relative">
                  <FiMail
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={changeHandler}
                    className="input-field py-2.5 pl-10 pr-4"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Bio{" "}
                  <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  rows="3"
                  name="bio"
                  value={formData.bio}
                  onChange={changeHandler}
                  placeholder="Share a short bio about yourself..."
                  className="input-field resize-none px-4 py-2.5"
                />
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <FiShield size={14} className="text-teal-700" />
                  Security
                </div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600">
                  New password{" "}
                  <span className="text-slate-400">
                    (leave blank to keep current password)
                  </span>
                </label>
                <div className="relative max-w-md">
                  <FiLock
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={changeHandler}
                    className="input-field py-2.5 pl-10 pr-4"
                  />
                </div>
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-5">
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary px-6 py-2.5"
                >
                  {saving ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FiSave size={15} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Danger Zone */}
          <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-sm font-semibold text-rose-800">
                  Danger Zone
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-rose-700/80">
                  Permanently delete your account and associated data. This
                  action cannot be undone.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDeleteOpen(true)}
                className="btn-danger shrink-0 px-4 py-2 text-xs font-semibold"
              >
                <FiTrash2 size={14} />
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={deleteOpen}
        title="Delete your account?"
        description="Are you sure you want to permanently delete your account? All access to your dashboard and rental history will be removed immediately."
        confirmLabel="Yes, delete account"
        loading={deleting}
        onConfirm={confirmDeleteAccount}
        onCancel={() => setDeleteOpen(false)}
      />
    </AppLayout>
  );
};

export default Profile;
