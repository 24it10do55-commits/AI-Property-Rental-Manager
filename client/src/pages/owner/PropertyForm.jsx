import {
  FiHome,
  FiMapPin,
  FiTag,
  FiImage,
  FiX,
  FiZap,
  FiArrowLeft,
  FiSave,
} from "react-icons/fi";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api, { imageUrl } from "../../services/api";
import AppLayout from "../../components/AppLayout";
import PageHeader from "../../components/PageHeader";

const PropertyForm = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    categoryId: "",
    location: "",
    price: "",
    bedRooms: "",
    bathRooms: "",
    area: "",
    description: "",
  });

  const [newImages, setNewImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    api
      .get("/categories/all-categories")
      .then((res) => setCategories(res.data.category || []))
      .catch((error) => console.log(error));
  }, []);

  useEffect(() => {
    if (!isEditMode) return;

    const fetchProperty = async () => {
      try {
        const res = await api.get(`/properties/get-property/${id}`);
        const p = res.data.property;
        setFormData({
          title: p.title || "",
          categoryId: p.categoryId?._id || p.categoryId || "",
          location: p.location || "",
          price: p.price ?? "",
          bedRooms: p.bedRooms ?? "",
          bathRooms: p.bathRooms ?? "",
          area: p.area ?? "",
          description: p.description || "",
        });
        setExistingImages(p.images || []);
      } catch (error) {
        toast.error(error.response?.data?.msg || "Failed to load property");
      }
    };

    fetchProperty();
  }, [id]);

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const changeImagesHandler = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + newImages.length + existingImages.length > 5) {
      toast.error("You can upload a maximum of 5 images");
      return;
    }

    setNewImages((prev) => [...prev, ...files]);
  };

  const removeNewImage = (index) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  };

  const generateDescription = async () => {
    const { title, location, bedRooms, bathRooms, area, price, categoryId } =
      formData;

    if (
      !title ||
      !location ||
      !bedRooms ||
      !bathRooms ||
      !area ||
      !price ||
      !categoryId
    ) {
      toast.error(
        "Fill title, category, location, price, bedrooms, bathrooms and area first",
      );
      return;
    }

    const category = categories.find((c) => c._id === categoryId);

    try {
      setGenerating(true);

      const res = await api.post("/ai/generate-description", {
        title,
        location,
        bedRooms,
        bathRooms,
        area,
        price,
        categoryName: category?.categoryName,
      });

      setFormData((prev) => ({
        ...prev,
        description: res.data.description || "",
      }));
      toast.success("Description generated");
    } catch (error) {
      toast.error(
        error.response?.data?.msg || "Failed to generate description",
      );
    } finally {
      setGenerating(false);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });
      newImages.forEach((file) => data.append("images", file));

      let res;
      if (isEditMode) {
        res = await api.put(`/properties/update/${id}`, data);
      } else {
        res = await api.post("/properties/add-property", data);
      }

      toast.success(res.data.msg || "Property Saved Successfully");
      navigate("/owner/properties");
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to save property");
    } finally {
      setLoading(false);
    }
  };

  const totalImages = existingImages.length + newImages.length;

  return (
    <AppLayout maxWidth="max-w-4xl">
      <div className="mb-4">
        <Link
          to="/owner/properties"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-teal-700"
        >
          <FiArrowLeft size={16} />
          Back to My Properties
        </Link>
      </div>

      <PageHeader
        eyebrow={isEditMode ? "Edit Listing" : "New Listing"}
        title={isEditMode ? "Edit Property" : "Add Property"}
        description={
          isEditMode
            ? "Update your property information, pricing, description, or images."
            : "Provide clear property details and photos to attract quality renters."
        }
      />

      <form onSubmit={submitHandler} className="space-y-6">
        {/* Basic Details */}
        <div className="card-surface rounded-2xl p-6">
          <h2 className="mb-4 font-display text-sm font-semibold text-slate-900">
            Basic Information
          </h2>

          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Property Title
              </label>
              <div className="relative">
                <FiHome
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Sunny 2BHK Apartment"
                  value={formData.title}
                  onChange={changeHandler}
                  className="input-field py-2.5 pl-10 pr-4"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Category
                </label>
                <div className="relative">
                  <FiTag
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={changeHandler}
                    className="input-field py-2.5 pl-10 pr-4 text-slate-700"
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.categoryName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Location
                </label>
                <div className="relative">
                  <FiMapPin
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. Andheri West, Mumbai"
                    value={formData.location}
                    onChange={changeHandler}
                    className="input-field py-2.5 pl-10 pr-4"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Rent / mo (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  placeholder="18000"
                  value={formData.price}
                  onChange={changeHandler}
                  className="input-field tabular-nums px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Bedrooms
                </label>
                <input
                  type="number"
                  name="bedRooms"
                  placeholder="2"
                  value={formData.bedRooms}
                  onChange={changeHandler}
                  className="input-field tabular-nums px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Bathrooms
                </label>
                <input
                  type="number"
                  name="bathRooms"
                  placeholder="2"
                  value={formData.bathRooms}
                  onChange={changeHandler}
                  className="input-field tabular-nums px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Area (sq.ft)
                </label>
                <input
                  type="number"
                  name="area"
                  placeholder="950"
                  value={formData.area}
                  onChange={changeHandler}
                  className="input-field tabular-nums px-3.5 py-2.5"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="card-surface rounded-2xl p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-sm font-semibold text-slate-900">
                Description
              </h2>
              <p className="text-xs text-slate-500">
                Highlight amenities, neighborhood perks, and layout details.
              </p>
            </div>
            <button
              type="button"
              onClick={generateDescription}
              disabled={generating}
              className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 disabled:opacity-60 cursor-pointer"
            >
              {generating ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-teal-300 border-t-teal-700" />
                  Generating...
                </>
              ) : (
                <>
                  <FiZap size={13} />
                  Generate with AI
                </>
              )}
            </button>
          </div>
          <textarea
            rows="5"
            name="description"
            placeholder="Describe the property..."
            value={formData.description}
            onChange={changeHandler}
            className="input-field resize-none px-4 py-3 leading-relaxed"
          />
        </div>

        {/* Images */}
        <div className="card-surface rounded-2xl p-6">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="font-display text-sm font-semibold text-slate-900">
                Property Photos
              </h2>
              <p className="text-xs text-slate-500">
                Upload up to 5 clear images showing rooms and surroundings.
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 tabular-nums">
              {totalImages} / 5
            </span>
          </div>

          <label className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 text-slate-500 transition hover:border-teal-500 hover:bg-teal-50/40">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={changeImagesHandler}
              className="hidden"
            />
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-teal-700 shadow-xs">
              <FiImage size={18} />
            </span>
            <span className="mt-2.5 text-sm font-semibold text-slate-700">
              Click to upload images
            </span>
            <span className="mt-0.5 text-xs text-slate-400">
              PNG, JPG, WEBP up to 5 photos total
            </span>
          </label>

          {(existingImages.length > 0 || newImages.length > 0) && (
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {existingImages.map((img, i) => (
                <div
                  key={`existing-${i}`}
                  className="aspect-square overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                >
                  <img
                    src={imageUrl(img)}
                    alt="Existing"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}

              {newImages.map((file, i) => (
                <div
                  key={`new-${i}`}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-teal-200 bg-slate-100"
                >
                  <img
                    src={URL.createObjectURL(file)}
                    alt="New upload"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeNewImage(i)}
                    className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/75 text-white shadow-sm transition hover:bg-rose-600 cursor-pointer"
                    aria-label="Remove image"
                  >
                    <FiX size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit bar */}
        <div className="flex items-center justify-end gap-3">
          <Link to="/owner/properties" className="btn-secondary px-5 py-2.5">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary px-6 py-2.5"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Saving...
              </>
            ) : (
              <>
                <FiSave size={15} />
                {isEditMode ? "Update Property" : "Publish Property"}
              </>
            )}
          </button>
        </div>
      </form>
    </AppLayout>
  );
};

export default PropertyForm;
