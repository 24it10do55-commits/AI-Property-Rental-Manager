import { Link } from "react-router-dom";
import {
  FiUsers,
  FiHome,
  FiTag,
  FiFileText,
  FiArrowRight,
  FiBarChart2,
} from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import { StatCardSkeleton } from "../../components/Skeleton";

const toneMap = {
  teal: "bg-teal-50 text-teal-700 border-teal-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  sky: "bg-sky-50 text-sky-700 border-sky-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/dashboard-stats");
      setStats(res.data.stats);
    } catch (error) {
      toast.error(
        error.response?.data?.msg || "Failed to load dashboard stats",
      );
    } finally {
      setLoading(false);
    }
  };

  const groups = stats
    ? [
        {
          title: "Users & Owners",
          subtitle: "Registered platform accounts",
          Icon: FiUsers,
          tone: "sky",
          to: "/admin/users",
          cta: "Manage users",
          items: [
            { label: "Total Users", value: stats.users?.totalUsers || 0 },
            { label: "Total Owners", value: stats.users?.totalOwners || 0 },
          ],
        },
        {
          title: "Categories",
          subtitle: "Active listing classifications",
          Icon: FiTag,
          tone: "teal",
          to: "/admin/categories",
          cta: "Manage categories",
          items: [
            {
              label: "Total Categories",
              value: stats.categories?.totalCategories || 0,
            },
          ],
        },
        {
          title: "Properties",
          subtitle: "Listings across all property owners",
          Icon: FiHome,
          tone: "emerald",
          to: "/admin/properties",
          cta: "View properties",
          items: [
            { label: "Total", value: stats.properties?.totalProperties || 0 },
            {
              label: "Available",
              value: stats.properties?.availableProperties || 0,
            },
            { label: "Rented", value: stats.properties?.rentedProperties || 0 },
            {
              label: "Inactive",
              value: stats.properties?.inactiveProperties || 0,
            },
          ],
        },
        {
          title: "Rental Requests",
          subtitle: "Request lifecycle overview",
          Icon: FiFileText,
          tone: "amber",
          to: "/admin/analytics",
          cta: "Open analytics",
          items: [
            {
              label: "Total",
              value: stats.rentalRequests?.totalRentalRequests || 0,
            },
            {
              label: "Pending",
              value: stats.rentalRequests?.pendingRequests || 0,
            },
            {
              label: "Approved",
              value: stats.rentalRequests?.approvedRequests || 0,
            },
            {
              label: "Rejected",
              value: stats.rentalRequests?.rejectedRequests || 0,
            },
          ],
        },
      ]
    : [];

  return (
    <AppLayout>
      <PageHeader
        eyebrow="Admin Workspace"
        title="Platform Overview"
        description="Real-time metrics across users, listings, categories, and rental requests."
        actions={
          <Link to="/admin/analytics" className="btn-primary px-4 py-2.5">
            <FiBarChart2 size={15} />
            View Analytics
          </Link>
        }
      />

      {loading ? (
        <div className="space-y-6">
          <StatCardSkeleton count={4} />
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="skeleton h-44 rounded-2xl" />
            <div className="skeleton h-44 rounded-2xl" />
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {groups.map(({ title, subtitle, Icon, tone, items, to, cta }) => (
            <div
              key={title}
              className="card-surface flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${toneMap[tone]}`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h2 className="font-display text-base font-semibold text-slate-900">
                        {title}
                      </h2>
                      <p className="text-xs text-slate-500">{subtitle}</p>
                    </div>
                  </div>

                  <Link
                    to={to}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    {cta}
                    <FiArrowRight size={13} />
                  </Link>
                </div>

                <div
                  className={`mt-5 grid gap-3 ${
                    items.length === 1
                      ? "grid-cols-1"
                      : items.length === 2
                        ? "grid-cols-2"
                        : "grid-cols-2 sm:grid-cols-4"
                  }`}
                >
                  {items.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4"
                    >
                      <p className="tabular-nums font-display text-2xl font-bold text-slate-900">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default AdminDashboard;
