import { FiFileText, FiHome, FiBarChart2 } from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import StatusBadge from "../../components/StatusBadge";
import EmptyState from "../../components/EmptyState";
import { ListSkeleton } from "../../components/Skeleton";

const Bar = ({ label, value, total, color }) => {
  const pct = total ? Math.round((value / total) * 100) : 0;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="tabular-nums font-semibold text-slate-900">
          {value}{" "}
          <span className="font-normal text-slate-400">({pct}%)</span>
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

const tabs = ["all", "pending", "approved", "rejected"];

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/dashboard-stats")
      .then((res) => setStats(res.data.stats))
      .catch((error) =>
        toast.error(error.response?.data?.msg || "Failed to load stats"),
      );
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [activeTab]);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const params = {};
      if (activeTab !== "all") params.status = activeTab;

      const res = await api.get("/admin/all-rental-requests", { params });
      setRequests(res.data.rentalRequests || []);
    } catch (error) {
      if (error.response?.status !== 404) {
        toast.error(error.response?.data?.msg || "Failed to load requests");
      }
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const p = stats?.properties;
  const r = stats?.rentalRequests;

  return (
    <AppLayout>
      <PageHeader
        eyebrow="Administration"
        title="Platform Analytics"
        description="Status distributions for properties and rental requests across the system."
      />

      {stats && (
        <div className="mb-8 grid gap-5 md:grid-cols-2">
          <div className="card-surface rounded-2xl p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-teal-700">
                  <FiHome size={17} />
                </span>
                <div>
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Properties by Status
                  </h2>
                  <p className="text-xs text-slate-500">
                    {p?.totalProperties || 0} total listings
                  </p>
                </div>
              </div>
              <FiBarChart2 size={16} className="text-slate-300" />
            </div>

            <div className="space-y-4">
              <Bar
                label="Available"
                value={p?.availableProperties || 0}
                total={p?.totalProperties || 0}
                color="bg-emerald-500"
              />
              <Bar
                label="Rented"
                value={p?.rentedProperties || 0}
                total={p?.totalProperties || 0}
                color="bg-sky-500"
              />
              <Bar
                label="Inactive"
                value={p?.inactiveProperties || 0}
                total={p?.totalProperties || 0}
                color="bg-slate-400"
              />
            </div>
          </div>

          <div className="card-surface rounded-2xl p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-100 bg-amber-50 text-amber-700">
                  <FiFileText size={17} />
                </span>
                <div>
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Rental Requests by Status
                  </h2>
                  <p className="text-xs text-slate-500">
                    {r?.totalRentalRequests || 0} total requests
                  </p>
                </div>
              </div>
              <FiBarChart2 size={16} className="text-slate-300" />
            </div>

            <div className="space-y-4">
              <Bar
                label="Pending"
                value={r?.pendingRequests || 0}
                total={r?.totalRentalRequests || 0}
                color="bg-amber-500"
              />
              <Bar
                label="Approved"
                value={r?.approvedRequests || 0}
                total={r?.totalRentalRequests || 0}
                color="bg-emerald-500"
              />
              <Bar
                label="Rejected"
                value={r?.rejectedRequests || 0}
                total={r?.totalRentalRequests || 0}
                color="bg-rose-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* All Rental Requests */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-lg font-semibold text-slate-900">
          All Rental Requests
        </h2>

        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                activeTab === tab
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <ListSkeleton count={4} />
      ) : requests.length === 0 ? (
        <EmptyState
          icon={FiFileText}
          title="No rental requests found"
          description="There are no rental requests matching the selected status filter."
        />
      ) : (
        <div className="card-surface divide-y divide-slate-100 rounded-2xl">
          {requests.map((req) => (
            <div
              key={req._id}
              className="flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-slate-50/60 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <h3 className="truncate font-display text-[15px] font-semibold text-slate-900">
                  {req.propertyId?.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Requested by{" "}
                  <span className="font-medium text-slate-700">
                    {req.userId?.fullName}
                  </span>{" "}
                  <span className="text-slate-300">•</span> Owner:{" "}
                  <span className="font-medium text-slate-700">
                    {req.ownerId?.fullName}
                  </span>
                </p>
              </div>

              <StatusBadge
                status={req.status}
                withIcon
                className="w-fit px-3 py-1 text-xs"
              />
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default Analytics;
