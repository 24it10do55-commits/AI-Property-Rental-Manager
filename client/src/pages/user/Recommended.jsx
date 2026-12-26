import { Link } from "react-router-dom";
import { FiZap, FiArrowUpRight, FiSearch } from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import PropertyCard from "../../components/PropertyCard";
import EmptyState from "../../components/EmptyState";
import { PropertyGridSkeleton } from "../../components/Skeleton";

const Recommended = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommended();
  }, []);

  const fetchRecommended = async () => {
    try {
      setLoading(true);
      const res = await api.get("/ai/recommend");
      setProperties(res.data.recommendedProperty || []);
    } catch (error) {
      if (error.response?.status !== 404) {
        toast.error(
          error.response?.data?.msg || "Failed to get recommendations",
        );
      }
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <PageHeader
        eyebrow="AI Powered"
        title="Recommended for You"
        description="Curated property matches based on the homes you have shown interest in."
        actions={
          <Link to="/user/properties" className="btn-secondary px-4 py-2">
            <FiSearch size={14} />
            Browse All
          </Link>
        }
      />

      {loading ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-medium text-teal-700">
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-teal-200 border-t-teal-700" />
            AI is finding the best matches for you...
          </div>
          <PropertyGridSkeleton count={6} />
        </div>
      ) : properties.length === 0 ? (
        <EmptyState
          icon={FiZap}
          title="No recommendations available yet"
          description="Explore a few properties and send requests so our AI can tailor personalized suggestions."
          action={
            <Link to="/user/properties" className="btn-primary px-4 py-2.5 text-xs">
              Explore Properties
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <Link
              key={property._id}
              to={`/user/properties/${property._id}`}
              className="block h-full"
            >
              <PropertyCard
                property={property}
                footerRight={
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                    View <FiArrowUpRight size={14} />
                  </span>
                }
              />
            </Link>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default Recommended;
