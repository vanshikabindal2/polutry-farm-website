import React, { useEffect, useRef, useState } from "react";
import { apiRequest } from "../../../frontend/src/data/api";
import "./ManageService.css";

const emptyForm = {
  title: "",
  category: "Poultry",
  text: "",
  img: "",
 
};

export default function ManageService() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const result = await apiRequest("/services");
      setServices(result.data || []);
      setError("");
    } catch (err) {
      setError(err.message || "Services load nahi ho payi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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

      setForm((prev) => ({ ...prev, img: result.data.imageUrl }));
    } catch (err) {
      alert(err.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  // open an empty form
  const handleAdd = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  // close the popup and clear it
  const resetForm = () => {
    setShowForm(false);
    setEditId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.text.trim() || !form.img.trim()) {
      alert("Please fill all required fields and choose an image.");
      return;
    }

    try {
      setSaving(true);

      const serviceData = {
        title: form.title.trim(),
        category: form.category.trim() || "Poultry",
        text: form.text.trim(),
        img: form.img.trim(),
       
      };

      // PUT when editing, POST when adding
      await apiRequest(editId ? `/services/${editId}` : "/services", {
        method: editId ? "PUT" : "POST",
        body: JSON.stringify(serviceData),
      });

      alert(editId ? "Service updated successfully!" : "Service added successfully!");
      resetForm();
      await fetchServices();
    } catch (err) {
      alert(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (service) => {
    setEditId(service._id);
    setForm({
      title: service.title || "",
      category: service.category || "Poultry",
      text: service.text || "",
      img: service.img || "",
      
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;

    try {
      await apiRequest(`/services/${id}`, { method: "DELETE" });
      setServices((prev) => prev.filter((item) => item._id !== id));
      if (editId === id) resetForm();
      alert("Service deleted successfully!");
    } catch (err) {
      alert(err.message || "Unable to delete service.");
    }
  };

  return (
    <div className="manage-service">
      <div className="manage-service-heading">
        <div>
          <h2>Manage Our Services</h2>
          <p>Add, update and manage your website services.</p>
        </div>
        <button type="button" className="add-service-btn" onClick={handleAdd}>
          + Add New Service
        </button>
      </div>

      {showForm && (
        <div className="service-overlay">
          <form className="service-form" onSubmit={handleSubmit}>
            <div className="service-form-heading">
              <h3>{editId ? "Update Service" : "Add New Service"}</h3>
              <button
                type="button"
                className="close-btn"
                onClick={resetForm}
                disabled={uploading}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="service-form-grid">
              <div className="service-field">
                <label>Service Title *</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter service title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="service-field">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  placeholder="Poultry"
                  value={form.category}
                  onChange={handleChange}
                />
              </div>

              <div className="service-field full">
                <label>Service Image *</label>

                <div className="service-upload">
                  {form.img ? (
                    <img key={form.img} src={form.img} alt="Service preview" />
                  ) : (
                    <span>No image selected</span>
                  )}

                  <button
                    type="button"
                    className="gallery-btn"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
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
                </div>
              </div>

              <div className="service-field full">
                <label>Description *</label>
                <textarea
                  name="text"
                  placeholder="Enter service description"
                  rows="4"
                  value={form.text}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="service-field full">
                
              </div>
            </div>

            <div className="service-form-actions">
              <button type="submit" disabled={saving || uploading}>
                {saving ? "Please wait..." : editId ? "Update Service" : "Add Service"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
                disabled={uploading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="service-list-heading">
        <p>
          Total Services: <strong>{services.length}</strong>
        </p>
      </div>

      {loading ? (
        <p>Loading services...</p>
      ) : error ? (
        <p className="service-error">{error}</p>
      ) : services.length === 0 ? (
        <p>No services added yet.</p>
      ) : (
        <div className="service-admin-list">
          {services.map((service) => (
            <div className="service-admin-card" key={service._id}>
              <img src={service.img} alt={service.title} />

              <div className="service-admin-info">
                <span>{service.category}</span>
                <h4>{service.title}</h4>
                <p>{service.text}</p>
              </div>

              <div className="service-admin-actions">
                <button
                  type="button"
                  className="edit-service-btn"
                  onClick={() => handleEdit(service)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="delete-service-btn"
                  onClick={() => handleDelete(service._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}