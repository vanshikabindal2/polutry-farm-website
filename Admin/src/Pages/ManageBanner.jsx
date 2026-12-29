import React, { useEffect, useRef, useState } from "react";
import { apiRequest } from "../../../frontend/src/data/api";

import "./ManageBanner.css";

const emptyBanner = {
  img: "",
  kicker: "",
  title: "",
  text: "",
};

export default function ManageBanner() {
  const [banners, setBanners] = useState([]);
  const [editingBanner, setEditingBanner] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef(null);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const result = await apiRequest("/banners");
      setBanners(result.data || []);
    } catch (error) {
      setMessage(error.message || "Unable to load banners.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleAdd = () => {
    setEditingBanner({ ...emptyBanner });
    setIsAdding(true);
    setMessage("");
  };

  const handleEdit = (banner) => {
    setEditingBanner({
      _id: banner._id,
      img: banner.img || "",
      kicker: banner.kicker || "",
      title: banner.title || "",
      text: banner.text || "",
    });
    setIsAdding(false);
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingBanner((previous) => ({ ...previous, [name]: value }));
  };

  // upload the picked photo and keep its url in the form
  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // so the same photo can be picked again

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("image", file);

      const result = await apiRequest("/gallery/upload", {
        method: "POST",
        body: formData,
      });

      setEditingBanner(
        (previous) => previous && { ...previous, img: result.data.imageUrl }
      );
    } catch (error) {
      alert(error.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const closeForm = () => {
    setEditingBanner(null);
    setIsAdding(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const { img, kicker, title, text } = editingBanner;

    if (!img.trim() || !title.trim() || !text.trim()) {
      alert("Please choose an image and fill title and description.");
      return;
    }

    try {
      setSaving(true);

      const bannerData = {
        img: img.trim(),
        kicker: kicker.trim(),
        title: title.trim(),
        text: text.trim(),
      };

      await apiRequest(
        isAdding ? "/banners" : `/banners/${editingBanner._id}`,
        {
          method: isAdding ? "POST" : "PUT",
          body: JSON.stringify(bannerData),
        }
      );

      closeForm();
      await fetchBanners();
      setMessage(
        isAdding
          ? "New banner added successfully!"
          : "Banner updated successfully!"
      );
    } catch (error) {
      alert(error.message || "Unable to save banner.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this banner?")) return;

    try {
      await apiRequest(`/banners/${id}`, { method: "DELETE" });
      await fetchBanners();
      setMessage("Banner deleted successfully!");
    } catch (error) {
      setMessage(error.message || "Unable to delete banner.");
    }
  };

  return (
    <div className="mb-page">
      <div className="mb-heading">
        <div>
          <h1>Manage Home Banners</h1>
          <p>Update your website slider images and content.</p>
        </div>

        <button className="mb-add-btn" onClick={handleAdd}>
          + Add New Banner
        </button>
      </div>

      {message && (
        <div className="mb-message">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      <p className="mb-count">
        Total Banners: <strong>{banners.length}</strong>
      </p>

      {loading ? (
        <p>Loading banners...</p>
      ) : banners.length === 0 ? (
        <p>No banners added yet.</p>
      ) : (
        <div className="mb-grid">
          {banners.map((banner, index) => (
            <div className="mb-card" key={banner._id}>
              <img
                className="mb-card-image"
                src={banner.img}
                alt={banner.title}
              />

              <div className="mb-card-info">
                <span className="mb-number">Banner {index + 1}</span>
                <small>{banner.kicker}</small>
                <h3>{banner.title}</h3>
                <p>{banner.text}</p>

                <div className="mb-card-buttons">
                  <button
                    className="mb-edit-btn"
                    onClick={() => handleEdit(banner)}
                  >
                    Edit Banner
                  </button>
                  <button
                    className="mb-delete-btn"
                    onClick={() => handleDelete(banner._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingBanner && (
        <div className="mb-overlay">
          <form className="mb-form" onSubmit={handleSave}>
            <div className="mb-form-heading">
              <h2>{isAdding ? "Add New Banner" : "Edit Banner"}</h2>
              <button
                type="button"
                className="mb-close"
                onClick={closeForm}
                disabled={uploading}
              >
                ×
              </button>
            </div>

            <label>Small Heading</label>
            <input
              name="kicker"
              value={editingBanner.kicker}
              onChange={handleChange}
              placeholder="Example: Free-range and happy"
            />

            <label>Main Heading *</label>
            <input
              name="title"
              value={editingBanner.title}
              onChange={handleChange}
              placeholder="Enter banner heading"
              required
            />

            <label>Description *</label>
            <textarea
              name="text"
              value={editingBanner.text}
              onChange={handleChange}
              placeholder="Enter banner description"
              rows="3"
              required
            />

            <label>Banner Image *</label>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              style={{
                padding: "12px 16px",
                border: "2px dashed #263d2e",
                borderRadius: 8,
                background: "#f7faf8",
                color: "#263d2e",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {uploading ? "Uploading..." : "▦ Choose from Gallery"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageUpload}
            />

            {editingBanner.img && (
              <div className="mb-preview-box">
                <p>Image Preview</p>
                <img
                  key={editingBanner.img}
                  src={editingBanner.img}
                  alt="Banner preview"
                />
              </div>
            )}

            <div className="mb-form-actions">
              <button
                type="submit"
                className="mb-save-btn"
                disabled={saving || uploading}
              >
                {saving
                  ? "Please wait..."
                  : isAdding
                  ? "Add Banner"
                  : "Save Changes"}
              </button>
              <button
                type="button"
                className="mb-cancel-btn"
                onClick={closeForm}
                disabled={uploading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}