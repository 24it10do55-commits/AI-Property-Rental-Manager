import { Link } from "react-router-dom";
import {
  FiSearch,
  FiHome,
  FiChevronLeft,
  FiChevronRight,
  FiZap,
  FiX,
  FiArrowUpRight,
} from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import PropertyCard from "../../components/PropertyCard";
import EmptyState from "../../components/EmptyState";
import { PropertyGridSkeleton } from "../../components/Skeleton";

const emptyFilters = {
  search: "",
  categoryId: "",
  minPrice: "",
  maxPrice: "",
};

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState(emptyFilters);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [requirement, setRequirement] = useState("");
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories/all-categories");
        setCategories(res.data.category || []);
      } catch (error) {
        console.log(error.response?.data?.msg);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchProperties();
    }, 400);

    return () => clearTimeout(delay);
  }, [filters, page]);

  const fetchProperties = async () => {
    try {
      setLoading(true);

      const params = { page, limit: 6 };
      if (filters.search) params.search = filters.search;
      if (filters.categoryId) params.categoryId = filters.categoryId;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;

      const res = await api.get("/properties/all-properties", { params });

      setProperties(res.data.properties);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      if (error.response?.status === 404) {
        setProperties([]);
        setTotalPages(1);
      } else {
        toast.error(error.response?.data?.msg || "Failed to load properties");
      }
    } finally {
      setLoading(false);
    }
  };

  const analyzeWithAI = async (e) => {
    if (e) e.preventDefault();
    if (!requirement.trim()) {
      toast.error("Please describe what you are looking for");
      return;
    }

    try {
      setAnalyzing(true);
      const res = await api.post("/ai/analyse-requirement", { requirement });
      const ai = res.data.filters || {};

      const matched = categories.find(
        (c) =>
          ai.categoryHint &&
          c.categoryName.toLowerCase().includes(ai.categoryHint.toLowerCase()),
      );

      setFilters({
        search: ai.location || "",
        categoryId: matched ? matched._id : "",
        minPrice: ai.minPrice || "",
        maxPrice: ai.maxPrice || "",
      });
      setPage(1);
      toast.success("Filters applied");
    } catch (error) {
      toast.error(
        error.response?.data?.msg || "AI could not analyze your request",
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const changeFilter = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters(emptyFilters);
    setRequirement("");
    setPage(1);
  };

  const hasActiveFilters = Boolean(
    filters.search || filters.categoryId || filters.minPrice || filters.maxPrice,
  );

  return (
    <AppLayout>
      <PageHeader
        eyebrow="Discover Homes"
        title="Browse Properties"
        description="Search verified rentals manually or describe your ideal home for AI-powered filtering."
        actions={
          <Link to="/user/recommended" className="btn-secondary px-4 py-2">
            <FiZap size={14} className="text-teal-700" />
            AI Picks
          </Link>
        }
      />

      {/* AI Search Bar */}
      <form
        onSubmit={analyzeWithAI}
        className="mb-5 rounded-2xl border border-teal-200/80 bg-[#F0FDFA] p-5 shadow-[0_1px_2px_rgba(15,118,110,0.06)]"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-teal-900">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-teal-700 text-white">
            <FiZap size={13} />
          </span>
          Smart AI Property Search
        </div>
        <p className="mt-1 text-xs text-teal-800/75">
          Describe location, bedrooms, or budget naturally and filters will be
          applied automatically.
        </p>

        <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            placeholder="e.g. 2BHK near Andheri under 20000"
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            className="input-field flex-1 border-teal-200 bg-white px-4 py-2.5"
          />
          <button
            type="submit"
            disabled={analyzing}
            className="btn-primary shrink-0 px-5 py-2.5"
          >
            {analyzing ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Analyzing...
              </>
            ) : (
              <>
                <FiZap size={14} />
                Find with AI
              </>
            )}
          </button>
        </div>
      </form>

      {/* Filter Bar */}
      <div className="card-surface mb-7 rounded-2xl p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <FiSearch
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              name="search"
              placeholder="Search title or location..."
              value={filters.search}
              onChange={changeFilter}
              className="input-field py-2.5 pl-10 pr-4"
            />
          </div>

          <select
            name="categoryId"
            value={filters.categoryId}
            onChange={changeFilter}
            className="input-field px-3.5 py-2.5 text-slate-700 lg:col-span-3"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.categoryName}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="minPrice"
            placeholder="Min price (₹)"
            value={filters.minPrice}
            onChange={changeFilter}
            className="input-field px-3.5 py-2.5 lg:col-span-2"
          />

          <input
            type="number"
            name="maxPrice"
            placeholder="Max price (₹)"
            value={filters.maxPrice}
            onChange={changeFilter}
            className="input-field px-3.5 py-2.5 lg:col-span-2"
          />

          <button
            type="button"
            disabled={!hasActiveFilters}
            onClick={clearFilters}
            className="btn-secondary px-3 py-2.5 text-xs font-semibold lg:col-span-1"
            title="Clear filters"
          >
            <FiX size={14} />
            <span className="lg:hidden">Clear filters</span>
          </button>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <PropertyGridSkeleton count={6} />
      ) : properties.length === 0 ? (
        <EmptyState
          icon={FiHome}
          title="No properties match your search"
          description="Try widening your price range, switching categories, or clearing active filters."
          action={
            hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="btn-secondary px-4 py-2 text-xs font-semibold"
              >
                Reset filters
              </button>
            )
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <Link
              to={`/user/properties/${property._id}`}
              key={property._id}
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="btn-secondary h-9 w-9 p-0"
            aria-label="Previous page"
          >
            <FiChevronLeft size={16} />
          </button>

          <span className="rounded-xl border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 tabular-nums">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="btn-secondary h-9 w-9 p-0"
            aria-label="Next page"
          >
            <FiChevronRight size={16} />
          </button>
        </div>
      )}
    </AppLayout>
  );
};

export default Properties;
