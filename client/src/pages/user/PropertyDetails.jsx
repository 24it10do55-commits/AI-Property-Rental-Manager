import {
  FiMapPin,
  FiHome,
  FiUser,
  FiPhone,
  FiMail,
  FiZap,
  FiArrowLeft,
  FiMaximize2,
  FiSend,
} from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api, { imageUrl } from "../../services/api";
import AppLayout from "../../components/AppLayout";
import StatusBadge from "../../components/StatusBadge";
import EmptyState from "../../components/EmptyState";

const PropertyDetails = () => {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const [summary, setSummary] = useState("");
  const [summarizing, setSummarizing] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setSummary("");
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/properties/get-property/${id}`);
      setProperty(res.data.property);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to load property");
    } finally {
      setLoading(false);
    }
  };

  const generateSummary = async () => {
    try {
      setSummarizing(true);
      const res = await api.get(`/ai/summary/${id}`);
      setSummary(res.data.summary || "");
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to generate summary");
    } finally {
      setSummarizing(false);
    }
  };

  const sendRequest = async () => {
    try {
      setSending(true);

      const requestData = {
        propertyId: id,
      };

      if (message.trim()) {
        requestData.message = message.trim();
      }

      const res = await api.post("/rental-requests/send-request", requestData);

      toast.success(res.data.msg || "Rental Request Sent Successfully");
      setMessage("");
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to send request");
    } finally {
      setSending(false);
    }
  };

  const images = property?.images || [];

  return (
    <AppLayout maxWidth="max-w-6xl">
      <div className="mb-5">
        <Link
          to="/user/properties"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-teal-700"
        >
          <FiArrowLeft size={16} />
          Back to Browse Properties
        </Link>
      </div>

      {loading ? (
        <div className="space-y-6">
          <div className="skeleton h-80 w-full rounded-2xl sm:h-[420px]" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <div className="skeleton h-7 w-2/3 rounded-md" />
              <div className="skeleton h-4 w-1/3 rounded-md" />
              <div className="skeleton h-28 w-full rounded-2xl" />
            </div>
            <div className="skeleton h-72 w-full rounded-2xl" />
          </div>
        </div>
      ) : !property ? (
        <EmptyState
          icon={FiHome}
          title="Property not found"
          description="This listing may have been removed or is temporarily unavailable."
          action={
            <Link to="/user/properties" className="btn-primary px-4 py-2 text-xs">
              Browse all properties
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="card-surface relative flex h-72 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 sm:h-[420px]">
              {images[activeImage] ? (
                <img
                  src={imageUrl(images[activeImage])}
                  alt={property.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-400">
                  <FiHome size={44} />
                  <span className="text-xs font-medium">No photos provided</span>
                </div>
              )}

              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm">
                  {property.categoryId?.categoryName || "Property"}
                </span>
                {property.status && (
                  <StatusBadge
                    status={property.status}
                    withDot
                    className="bg-white/95 shadow-sm backdrop-blur-sm"
                  />
                )}
              </div>
            </div>

            {images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`h-18 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                      activeImage === i
                        ? "border-teal-700 ring-2 ring-teal-700/15"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imageUrl(img)}
                      alt={`${property.title} view ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Content Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left: Details */}
            <div className="space-y-6 lg:col-span-2">
              <div className="card-surface rounded-2xl p-6">
                <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
                  {property.title}
                </h1>

                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                  <FiMapPin size={15} className="shrink-0 text-teal-700" />
                  {property.location}
                </p>

                {/* Key Metrics */}
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
                  <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4 text-center">
                    <p className="tabular-nums font-display text-xl font-bold text-slate-900">
                      {property.bedRooms}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      Bedrooms
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4 text-center">
                    <p className="tabular-nums font-display text-xl font-bold text-slate-900">
                      {property.bathRooms}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      Bathrooms
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4 text-center">
                    <p className="tabular-nums inline-flex items-center gap-1 font-display text-xl font-bold text-slate-900">
                      <FiMaximize2 size={14} className="text-slate-400" />
                      {property.area}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      Sq.ft Area
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    About this property
                  </h2>
                  <p className="mt-2.5 whitespace-pre-line text-sm leading-7 text-slate-600">
                    {property.description}
                  </p>
                </div>
              </div>

              {/* AI Summary Card */}
              <div className="rounded-2xl border border-teal-200/80 bg-[#F0FDFA] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-700 text-white">
                      <FiZap size={14} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-teal-950">
                        AI Property Summary
                      </p>
                      <p className="text-xs text-teal-800/75">
                        Get a quick highlight breakdown of this listing
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={generateSummary}
                    disabled={summarizing}
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    {summarizing ? (
                      <>
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Generating...
                      </>
                    ) : summary ? (
                      "Regenerate"
                    ) : (
                      "Generate Summary"
                    )}
                  </button>
                </div>

                {summary && (
                  <p className="mt-4 rounded-xl border border-teal-200/70 bg-white p-4 text-sm leading-relaxed text-slate-700">
                    {summary}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Pricing & Request Card */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="card-surface rounded-2xl p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Monthly Rent
                </p>
                <p className="tabular-nums mt-1 font-display text-3xl font-bold text-slate-900">
                  ₹{property.price?.toLocaleString()}
                  <span className="font-sans text-sm font-normal text-slate-500">
                    {" "}/ month
                  </span>
                </p>

                {/* Owner Details */}
                <div className="mt-5 border-t border-slate-100 pt-5">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Listed by
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
                      <FiUser size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {property.ownerId?.fullName}
                      </p>
                      <p className="text-xs text-slate-500">Property Owner</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                    <p className="flex items-center gap-2 truncate">
                      <FiMail size={13} className="shrink-0 text-slate-400" />
                      <span className="truncate">{property.ownerId?.email}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <FiPhone size={13} className="shrink-0 text-slate-400" />
                      <span>{property.ownerId?.phone}</span>
                    </p>
                  </div>
                </div>

                {/* Request Form */}
                {property.status === "available" ? (
                  <div className="mt-5 border-t border-slate-100 pt-5">
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Message to owner{" "}
                      <span className="font-normal text-slate-400">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Introduce yourself or share move-in dates..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="input-field resize-none px-3.5 py-2.5"
                    />

                    <button
                      type="button"
                      onClick={sendRequest}
                      disabled={sending}
                      className="btn-primary mt-3 w-full py-3"
                    >
                      {sending ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Sending request...
                        </>
                      ) : (
                        <>
                          <FiSend size={15} />
                          Send Rental Request
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-xs font-medium text-slate-600">
                    This property is currently{" "}
                    <span className="font-semibold capitalize text-slate-800">
                      {property.status}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default PropertyDetails;
