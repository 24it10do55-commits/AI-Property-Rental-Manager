import { FiEdit2, FiTrash2, FiTag, FiPlus, FiSave, FiX } from "react-icons/fi";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";
import StatusBadge from "../../components/StatusBadge";
import EmptyState from "../../components/EmptyState";
import ConfirmModal from "../../components/ConfirmModal";
import { ListSkeleton } from "../../components/Skeleton";

const emptyForm = { categoryName: "", description: "", status: "active" };

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get("/categories/all-categories");
      setCategories(res.data.category || []);
    } catch (error) {
      if (error.response?.status !== 404) {
        toast.error(error.response?.data?.msg || "Failed to load categories");
      }
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setFormData({
      categoryName: cat.categoryName,
      description: cat.description,
      status: cat.status,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      let res;
      if (editingId) {
        res = await api.put(`/categories/update/${editingId}`, formData);
      } else {
        res = await api.post("/categories/add-category", formData);
      }

      toast.success(res.data.msg);
      cancelEdit();
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to save category");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      const res = await api.delete(`/categories/delete/${deleteTarget._id}`);
      toast.success(res.data.msg || "Category Deleted Successfully");
      setCategories((prev) => prev.filter((c) => c._id !== deleteTarget._id));
      if (editingId === deleteTarget._id) cancelEdit();
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to delete category");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AppLayout maxWidth="max-w-5xl">
      <PageHeader
        eyebrow="Administration"
        title="Manage Categories"
        description="Configure property categories available when owners create or update listings."
      />

      {/* Add / Edit Form */}
      <form
        onSubmit={submitHandler}
        className={`card-surface mb-7 rounded-2xl p-6 ${
          editingId ? "border-teal-300 ring-2 ring-teal-500/10" : ""
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-sm font-semibold text-slate-900">
            {editingId ? "Edit Category" : "Add New Category"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <FiX size={14} /> Cancel edit
            </button>
          )}
        </div>

        <div className="grid gap-3.5 sm:grid-cols-4">
          <input
            type="text"
            name="categoryName"
            placeholder="Category name (e.g. 2BHK Apartment)"
            value={formData.categoryName}
            onChange={changeHandler}
            className="input-field px-3.5 py-2.5"
          />
          <input
            type="text"
            name="description"
            placeholder="Description (min 10 characters)"
            value={formData.description}
            onChange={changeHandler}
            className="input-field px-3.5 py-2.5 sm:col-span-2"
          />
          <select
            name="status"
            value={formData.status}
            onChange={changeHandler}
            className="input-field px-3.5 py-2.5 text-slate-700"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-4 flex justify-end gap-2.5">
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="btn-secondary px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className="btn-primary px-5 py-2.5 text-xs"
          >
            {saving ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Saving...
              </>
            ) : editingId ? (
              <>
                <FiSave size={14} />
                Update Category
              </>
            ) : (
              <>
                <FiPlus size={14} />
                Add Category
              </>
            )}
          </button>
        </div>
      </form>

      {/* Category List */}
      {loading ? (
        <ListSkeleton count={4} />
      ) : categories.length === 0 ? (
        <EmptyState
          icon={FiTag}
          title="No categories yet"
          description="Add your first property category using the form above."
        />
      ) : (
        <div className="space-y-3">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className="card-surface flex flex-col justify-between gap-4 rounded-2xl p-5 transition hover:border-slate-300 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-[15px] font-semibold text-slate-900">
                    {cat.categoryName}
                  </h3>
                  <StatusBadge status={cat.status} withDot />
                </div>
                <p className="mt-1 text-sm text-slate-500">{cat.description}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(cat)}
                  className="btn-secondary px-3.5 py-1.5 text-xs font-semibold"
                >
                  <FiEdit2 size={13} />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(cat)}
                  className="btn-danger px-3.5 py-1.5 text-xs font-semibold"
                >
                  <FiTrash2 size={13} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete category?"
        description={`Are you sure you want to delete "${deleteTarget?.categoryName || "this category"}"?`}
        confirmLabel="Delete Category"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AppLayout>
  );
};

export default Categories;
