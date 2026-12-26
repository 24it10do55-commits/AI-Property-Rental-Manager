import { Link } from "react-router-dom";
import {
  FiHome,
  FiCheckCircle,
  FiKey,
  FiInbox,
  FiPlus,
  FiGrid,
  FiUser,
  FiArrowRight,
} from "react-icons/fi";
import { useState, useEffect } from "react";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import EmptyState from "../../components/EmptyState";
import { StatCardSkeleton, ListSkeleton } from "../../components/Skeleton";

const OwnerDashboard = () => {
  const [name, setName] = useState("");
  const [properties, setProperties] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);

    const [profileRes, propertiesRes, requestsRes] = await Promise.allSettled([
      api.get("/users/my-profile"),
      api.get("/properties/my-properties"),
      api.get("/rental-requests/property-requests"),
    ]);

    if (profileRes.status === "fulfilled") {
      setName(profileRes.value.data.user?.fullName || "");
    }
    if (propertiesRes.status === "fulfilled") {
      setProperties(propertiesRes.value.data.properties || []);
    }
    if (requestsRes.status === "fulfilled") {
      setRequests(requestsRes.value.data.rentalRequests || []);
    }

    setLoading(false);
  };

  const pendingRequests = requests.filter((r) => r.status === "pending");

  return (
    <AppLayout>
      <PageHeader
        eyebrow="Owner Console"
        title={`Welcome back${name ? `, ${name.split(" ")[0]}` : ""}`}
        description="Monitor your listings, occupancy status, and incoming tenant requests."
        actions={
          <Link to="/owner/properties/add" className="btn-primary px-4 py-2.5">
            <FiPlus size={16} />
            Add Property
          </Link>
        }
      />

      {loading ? (
        <div className="space-y-6">
          <StatCardSkeleton count={4} />
          <ListSkeleton count={3} />
        </div>
      ) : (
        <div className="space-y-7">
          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              label="My Properties"
              value={properties.length}
              icon={FiHome}
              tone="teal"
            />
            <StatCard
              label="Available"
              value={properties.filter((p) => p.status === "available").length}
              icon={FiCheckCircle}
              tone="emerald"
            />
            <StatCard
              label="Rented"
              value={properties.filter((p) => p.status === "rented").length}
              icon={FiKey}
              tone="sky"
            />
            <StatCard
              label="Pending Requests"
              value={pendingRequests.length}
              icon={FiInbox}
              tone="amber"
            />
          </div>

          {/* Quick links */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              to="/owner/properties/add"
              className="group card-interactive flex items-center justify-between gap-4 rounded-2xl border-teal-200/80 bg-[#F0FDFA]/50 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs">
                  <FiPlus size={20} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900">
                    Add a new property
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Upload photos and generate descriptions with AI
                  </p>
                </div>
              </div>
              <FiArrowRight
                size={17}
                className="shrink-0 text-teal-700 transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/owner/properties"
              className="group card-interactive flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
                  <FiGrid size={19} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900">
                    Manage my properties
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Edit details, update images, or remove listings
                  </p>
                </div>
              </div>
              <FiArrowRight
                size={17}
                className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-700"
              />
            </Link>
          </div>

          {/* Pending Requests */}
          <div>
            <div className="mb-3.5 flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Requests Waiting for Review
              </h2>
              {pendingRequests.length > 0 && (
                <Link
                  to="/owner/requests"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                >
                  View all <FiArrowRight size={13} />
                </Link>
              )}
            </div>

            {pendingRequests.length === 0 ? (
              <EmptyState
                icon={FiInbox}
                title="All caught up"
                description="There are no pending rental requests waiting for your review right now."
              />
            ) : (
              <div className="card-surface divide-y divide-slate-100 rounded-2xl">
                {pendingRequests.slice(0, 4).map((r) => (
                  <div
                    key={r._id}
                    className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-slate-900">
                        {r.propertyId?.title}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <FiUser size={12} className="text-slate-400" />
                        Requested by {r.userId?.fullName}
                      </p>
                    </div>
                    <Link
                      to="/owner/requests"
                      className="btn-primary shrink-0 px-4 py-2 text-xs"
                    >
                      Review Request
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default OwnerDashboard;
