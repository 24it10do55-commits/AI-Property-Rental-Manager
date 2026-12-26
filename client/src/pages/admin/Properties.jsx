import { FiHome, FiUser } from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import PropertyCard from "../../components/PropertyCard";
import EmptyState from "../../components/EmptyState";
import { PropertyGridSkeleton } from "../../components/Skeleton";

const tabs = ["all", "available", "rented", "inactive"];

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    fetchProperties();
  }, [activeTab]);

  const fetchProperties = async () => {
    try {
      setLoading(true);

      const params = {};
      if (activeTab !== "all") params.status = activeTab;

      const res = await api.get("/admin/all-properties", { params });
      setProperties(res.data.properties || []);
    } catch (error) {
      if (error.response?.status !== 404) {
        toast.error(error.response?.data?.msg || "Failed to load properties");
      }
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <PageHeader
        eyebrow="Administration"
        title="All Properties"
        description="Inspect every property listed on the platform across all owners."
      />

      {/* Status Tabs */}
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
        <PropertyGridSkeleton count={6} />
      ) : properties.length === 0 ? (
        <EmptyState
          icon={FiHome}
          title="No properties found"
          description="There are no listings matching the selected status filter."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((p) => (
            <PropertyCard
              key={p._id}
              property={p}
              showStatus
              footerRight={
                <span className="inline-flex max-w-[140px] items-center gap-1.5 truncate text-xs font-medium text-slate-500">
                  <FiUser size={12} className="shrink-0 text-slate-400" />
                  <span className="truncate">{p.ownerId?.fullName}</span>
                </span>
              }
            />
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default Properties;
