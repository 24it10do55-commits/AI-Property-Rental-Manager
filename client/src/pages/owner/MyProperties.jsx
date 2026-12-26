import { Link } from "react-router-dom";
import { FiHome, FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import PropertyCard from "../../components/PropertyCard";
import EmptyState from "../../components/EmptyState";
import ConfirmModal from "../../components/ConfirmModal";
import { PropertyGridSkeleton } from "../../components/Skeleton";

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await api.get("/properties/my-properties");
      setProperties(res.data.properties);
    } catch (error) {
      if (error.response?.status !== 404) {
        toast.error(error.response?.data?.msg || "Failed to load properties");
      }
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      const res = await api.delete(`/properties/delete/${deleteTarget._id}`);
      toast.success(res.data.msg || "Property Deleted Successfully");
      setProperties((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to delete property");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AppLayout>
      <PageHeader
        eyebrow="Owner Portfolio"
        title="My Properties"
        description="Manage, edit, and track the availability of your listed properties."
        actions={
          <Link to="/owner/properties/add" className="btn-primary px-4 py-2.5">
            <FiPlus size={16} />
            Add Property
          </Link>
        }
      />

      {loading ? (
        <PropertyGridSkeleton count={6} />
      ) : properties.length === 0 ? (
        <EmptyState
          icon={FiHome}
          title="No properties listed yet"
          description="Publish your first rental listing to start receiving requests from verified renters."
          action={
            <Link to="/owner/properties/add" className="btn-primary px-4 py-2.5 text-xs">
              <FiPlus size={14} />
              List your first property
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              showStatus
              actions={
                <>
                  <Link
                    to={`/owner/properties/edit/${property._id}`}
                    className="btn-secondary flex-1 py-2 text-xs font-semibold"
                  >
                    <FiEdit2 size={13} />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(property)}
                    className="btn-danger flex-1 py-2 text-xs font-semibold"
                  >
                    <FiTrash2 size={13} />
                    Delete
                  </button>
                </>
              }
            />
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete property listing?"
        description={`Are you sure you want to delete "${deleteTarget?.title || "this property"}"? This action cannot be undone.`}
        confirmLabel="Delete Property"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AppLayout>
  );
};

export default MyProperties;
