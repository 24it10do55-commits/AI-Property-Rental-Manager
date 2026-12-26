import { FiMapPin, FiUser, FiCheck, FiX, FiInbox } from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import StatusBadge from "../../components/StatusBadge";
import EmptyState from "../../components/EmptyState";
import { ListSkeleton } from "../../components/Skeleton";

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actingOn, setActingOn] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await api.get("/rental-requests/property-requests");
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

  const respondToRequest = async (requestId, action) => {
    try {
      setActingOn(requestId);

      const method = action === "approve" ? "put" : "patch";
      const res = await api[method](`/rental-requests/${action}/${requestId}`);
      toast.success(res.data.msg);
      fetchRequests();
    } catch (error) {
      toast.error(error.response?.data?.msg || "Action failed");
    } finally {
      setActingOn(null);
    }
  };

  return (
    <AppLayout maxWidth="max-w-5xl">
      <PageHeader
        eyebrow="Tenant Inquiries"
        title="Rental Requests"
        description="Review incoming applications from renters interested in your listed properties."
      />

      {loading ? (
        <ListSkeleton count={4} />
      ) : requests.length === 0 ? (
        <EmptyState
          icon={FiInbox}
          title="No rental requests yet"
          description="Requests submitted by renters for your properties will appear here."
        />
      ) : (
        <div className="space-y-4">
          {requests.map((req) => {
            const isActing = actingOn === req._id;

            return (
              <div
                key={req._id}
                className="card-surface rounded-2xl p-5 transition hover:border-slate-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {req.propertyId?.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                      <FiMapPin size={13} className="shrink-0 text-slate-400" />
                      {req.propertyId?.location}
                    </p>
                  </div>

                  <StatusBadge
                    status={req.status}
                    withIcon
                    className="px-3 py-1 text-xs"
                  />
                </div>

                <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                        <FiUser size={13} />
                      </span>
                      <span>{req.userId?.fullName}</span>
                    </div>

                    {req.message && (
                      <p className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs italic leading-relaxed text-slate-600">
                        "{req.message}"
                      </p>
                    )}
                  </div>

                  {req.status === "pending" && (
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => respondToRequest(req._id, "approve")}
                        disabled={isActing}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                      >
                        <FiCheck size={14} />
                        {isActing ? "Please wait..." : "Approve"}
                      </button>
                      <button
                        type="button"
                        onClick={() => respondToRequest(req._id, "reject")}
                        disabled={isActing}
                        className="btn-danger px-4 py-2 text-xs font-semibold"
                      >
                        <FiX size={14} />
                        {isActing ? "Please wait..." : "Reject"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AppLayout>
  );
};

export default Requests;
