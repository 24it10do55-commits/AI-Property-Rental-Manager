import { Link } from "react-router-dom";
import {
  FiHome,
  FiFileText,
  FiClock,
  FiCheckCircle,
  FiMapPin,
  FiSearch,
  FiZap,
  FiArrowRight,
} from "react-icons/fi";
import { useState, useEffect } from "react";
import api, { imageUrl } from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import EmptyState from "../../components/EmptyState";
import { StatCardSkeleton, ListSkeleton } from "../../components/Skeleton";

const Dashboard = () => {
  const [name, setName] = useState("");
  const [totalAvailable, setTotalAvailable] = useState(0);
  const [latestProperties, setLatestProperties] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);

    const [profileRes, propertiesRes, requestsRes] = await Promise.allSettled([
      api.get("/users/my-profile"),
      api.get("/properties/all-properties", { params: { limit: 3 } }),
      api.get("/rental-requests/my-requests"),
    ]);

    if (profileRes.status === "fulfilled") {
      setName(profileRes.value.data.user?.fullName || "");
    }

    if (propertiesRes.status === "fulfilled") {
      setLatestProperties(propertiesRes.value.data.properties || []);
      setTotalAvailable(propertiesRes.value.data.totalProperties || 0);
    }

    if (requestsRes.status === "fulfilled") {
      setRequests(requestsRes.value.data.rentalRequests || []);
    }

    setLoading(false);
  };

  const countBy = (status) =>
    requests.filter((r) => r.status === status).length;

  return (
    <AppLayout>
      <PageHeader
        eyebrow="Renter Dashboard"
        title={`Welcome back${name ? `, ${name.split(" ")[0]}` : ""}`}
        description="Track your rental activity and discover homes matched to your preferences."
        actions={
          <Link to="/user/properties" className="btn-primary px-4 py-2.5">
            <FiSearch size={15} />
            Browse Properties
          </Link>
        }
      />

      {loading ? (
        <div className="space-y-6">
          <StatCardSkeleton count={4} />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ListSkeleton count={3} />
            </div>
            <ListSkeleton count={3} />
          </div>
        </div>
      ) : (
        <div className="space-y-7">
          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              label="Available Properties"
              value={totalAvailable}
              icon={FiHome}
              tone="teal"
            />
            <StatCard
              label="My Requests"
              value={requests.length}
              icon={FiFileText}
              tone="sky"
            />
            <StatCard
              label="Pending Review"
              value={countBy("pending")}
              icon={FiClock}
              tone="amber"
            />
            <StatCard
              label="Approved"
              value={countBy("approved")}
              icon={FiCheckCircle}
              tone="emerald"
            />
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              to="/user/properties"
              className="group card-interactive flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
                  <FiSearch size={19} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900">
                    Browse all properties
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Filter by location, category, and budget
                  </p>
                </div>
              </div>
              <FiArrowRight
                size={17}
                className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-700"
              />
            </Link>

            <Link
              to="/user/recommended"
              className="group card-interactive flex items-center justify-between gap-4 rounded-2xl border-teal-200/80 bg-[#F0FDFA]/50 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs">
                  <FiZap size={19} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900">
                    AI Recommendations
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Personalized picks based on your activity
                  </p>
                </div>
              </div>
              <FiArrowRight
                size={17}
                className="shrink-0 text-teal-700 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Latest properties */}
            <div className="lg:col-span-2">
              <div className="mb-3.5 flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Latest Properties
                </h2>
                <Link
                  to="/user/properties"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                >
                  View all <FiArrowRight size={13} />
                </Link>
              </div>

              {latestProperties.length === 0 ? (
                <EmptyState
                  icon={FiHome}
                  title="No properties available yet"
                  description="New listings from owners will appear here once published."
                />
              ) : (
                <div className="space-y-3">
                  {latestProperties.map((p) => (
                    <Link
                      key={p._id}
                      to={`/user/properties/${p._id}`}
                      className="group card-interactive flex items-center justify-between gap-4 rounded-2xl p-4"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 text-slate-400">
                          {p.images?.[0] ? (
                            <img
                              src={imageUrl(p.images[0])}
                              alt={p.title}
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <FiHome size={20} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-semibold text-slate-900 group-hover:text-teal-700">
                            {p.title}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                            <FiMapPin size={12} className="shrink-0 text-slate-400" />
                            <span className="truncate">{p.location}</span>
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="tabular-nums font-display text-sm font-bold text-slate-900">
                          ₹{p.price?.toLocaleString()}
                        </p>
                        <p className="text-[11px] text-slate-400">per month</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Recent requests */}
            <div>
              <div className="mb-3.5 flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Recent Requests
                </h2>
                {requests.length > 0 && (
                  <Link
                    to="/user/requests"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    View all <FiArrowRight size={13} />
                  </Link>
                )}
              </div>

              {requests.length === 0 ? (
                <EmptyState
                  icon={FiFileText}
                  title="No requests yet"
                  description="Browse properties and send your first rental request."
                />
              ) : (
                <div className="card-surface divide-y divide-slate-100 rounded-2xl">
                  {requests.slice(0, 4).map((r) => (
                    <div
                      key={r._id}
                      className="flex items-center justify-between gap-3 p-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900">
                          {r.propertyId?.title || "Property"}
                        </p>
                        {r.propertyId?.location && (
                          <p className="mt-0.5 truncate text-xs text-slate-400">
                            {r.propertyId.location}
                          </p>
                        )}
                      </div>
                      <StatusBadge status={r.status} withDot />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default Dashboard;
