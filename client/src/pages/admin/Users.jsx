import { FiUser, FiTrash2, FiUsers } from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api, { imageUrl } from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import StatusBadge from "../../components/StatusBadge";
import EmptyState from "../../components/EmptyState";
import ConfirmModal from "../../components/ConfirmModal";
import { TableSkeleton } from "../../components/Skeleton";

const tabs = ["all", "user", "owner", "admin"];

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [activeTab]);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const params = {};
      if (activeTab !== "all") params.role = activeTab;

      const res = await api.get("/users/all-users", { params });
      setUsers(res.data.users || []);
    } catch (error) {
      if (error.response?.status !== 404) {
        toast.error(error.response?.data?.msg || "Failed to load users");
      }
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      const res = await api.delete(`/users/delete-user/${deleteTarget._id}`);
      toast.success(res.data.msg || "User Deleted Successfully");
      setUsers((prev) => prev.filter((u) => u._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to delete user");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AppLayout>
      <PageHeader
        eyebrow="Administration"
        title="Manage Users"
        description="View registered renters, property owners, and administrators across the platform."
      />

      {/* Segmented Role Tabs */}
      <div className="mb-6 inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
              activeTab === tab
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <TableSkeleton rows={6} />
      ) : users.length === 0 ? (
        <EmptyState
          icon={FiUsers}
          title="No users found"
          description="There are no accounts matching the selected role filter."
        />
      ) : (
        <div className="card-surface overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-5 py-3.5">Phone</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-slate-400">
                          {user.profileImage ? (
                            <img
                              src={imageUrl(user.profileImage)}
                              alt={user.fullName}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <FiUser size={15} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-900">
                            {user.fullName}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-600 tabular-nums">
                      {user.phone}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={user.role} withDot />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {user.role !== "admin" ? (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(user)}
                          className="btn-danger px-3 py-1.5 text-xs font-semibold"
                        >
                          <FiTrash2 size={13} />
                          Delete
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-slate-400">
                          Protected
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete user permanently?"
        description={`Are you sure you want to remove "${deleteTarget?.fullName || "this user"}" (${deleteTarget?.email || ""})? This cannot be undone.`}
        confirmLabel="Delete User"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AppLayout>
  );
};

export default Users;
