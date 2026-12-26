import { Link } from "react-router-dom";
import { FiMapPin, FiFileText, FiSearch } from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import StatusBadge from "../../components/StatusBadge";
import EmptyState from "../../components/EmptyState";
import { ListSkeleton } from "../../components/Skeleton";

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await api.get("/rental-requests/my-requests");
      setRequests(res.data.rentalRequests);
    } catch (error) {
      if (error.response?.status !== 404) {
        toast.error(error.response?.data?.msg || "Failed to load requests");
      }
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout maxWidth="max-w-5xl">
      <PageHeader
        eyebrow="Activity"
        title="My Rental Requests"
        description="Track approval statuses for every property you have requested."
        actions={
          <Link to="/user/properties" className="btn-primary px-4 py-2.5">
            <FiSearch size={15} />
            Browse Properties
          </Link>
        }
      />

      {loading ? (
        <ListSkeleton count={4} />
      ) : requests.length === 0 ? (
        <EmptyState
          icon={FiFileText}
          title="No rental requests yet"
          description="When you find a property you like, send a rental request to connect with the owner."
          action={
            <Link to="/user/properties" className="btn-primary px-4 py-2.5 text-xs">
              Find a property
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {requests.map((req) => (
            <div
              key={req._id}
              className="card-surface flex flex-col justify-between gap-4 rounded-2xl p-5 transition hover:border-slate-300 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <h3 className="truncate font-display text-base font-semibold text-slate-900">
                  {req.propertyId?.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <FiMapPin size={13} className="shrink-0 text-slate-400" />
                  <span className="truncate">{req.propertyId?.location}</span>
                </p>
                <p className="tabular-nums mt-2 text-sm font-semibold text-slate-800">
                  ₹{req.propertyId?.price?.toLocaleString()}
                  <span className="font-normal text-slate-400"> / month</span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <StatusBadge
                  status={req.status}
                  withIcon
                  className="px-3 py-1 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default MyRequests;
