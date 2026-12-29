import React, { useEffect, useRef, useState } from "react";
import { apiRequest } from "../../../frontend/src/data/api";

import "./ManageProduct.css";

// blank form for a new product
const emptyProduct = {
  name: "",
  price: "",
  unit: "per bird",
  img: "",
  description: "",
};

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [uploadingImage, setUploadingImage] = useState(false);

  const fileInputRef = useRef(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const result = await apiRequest("/products");
      setProducts(result.data || []);
    } catch (error) {
      setMessage(error.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  // load products when the page opens
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = () => {
    setEditingProduct({ ...emptyProduct });
    setIsAdding(true);
    setMessage("");
  };

  const handleEdit = (product) => {
    setEditingProduct({
      _id: product._id,
      name: product.name || "",
      price: product.price ?? "",
      unit: product.unit || "per bird",
      img: product.img || "",
      description: product.description || "",
    });
    setIsAdding(false);
    setMessage("");
  };

  // one handler for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct((previous) => ({ ...previous, [name]: value }));
  };

  // photo picked from the computer
  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];

    // clear it, so the same photo can be picked again
    e.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    try {
      setUploadingImage(true);
      setMessage("");

      const formData = new FormData();
      formData.append("image", file);

      const result = await apiRequest("/gallery/upload", {
        method: "POST",
        body: formData,
      });

      // use the new photo right away
      setEditingProduct((previous) => ({
        ...previous,
        img: result.data.imageUrl,
      }));
      setMessage("Image uploaded successfully!");
    } catch (error) {
      setMessage(error.message || "Image upload failed.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const { name, price, unit, img, description } = editingProduct;

    // check the form before saving
    if (!name.trim()) return setMessage("Please enter product name.");
    if (!img.trim()) {
      return setMessage("Please upload or select a product image.");
    }
    if (price === "" || !Number.isFinite(Number(price)) || Number(price) < 0) {
      return setMessage("Please enter a valid product price.");
    }
    if (!description.trim()) {
      return setMessage("Please enter product description.");
    }

    try {
      setSaving(true);

      const productData = {
        name: name.trim(),
        price: Number(price),
        unit: unit.trim() || "per bird",
        img: img.trim(),
        description: description.trim(),
      };

      // POST for new, PUT for edit
      const url = isAdding ? "/products" : `/products/${editingProduct._id}`;

      await apiRequest(url, {
        method: isAdding ? "POST" : "PUT",
        body: JSON.stringify(productData),
      });

      setMessage(
        isAdding
          ? "New product added successfully!"
          : "Product updated successfully!"
      );
      setEditingProduct(null);
      setIsAdding(false);
      await fetchProducts();
    } catch (error) {
      setMessage(error.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await apiRequest(`/products/${id}`, { method: "DELETE" });
      setMessage("Product deleted successfully!");
      await fetchProducts();
    } catch (error) {
      setMessage(error.message || "Unable to delete product.");
    }
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setIsAdding(false);
  };

  return (
    <div className="mp-page">
      <main className="mp-container">
        <div className="mp-heading">
          <div>
            <h1>Manage Products</h1>
            <p>Add, edit, update prices and manage your farm products.</p>
          </div>

          <button type="button" className="mp-add-btn" onClick={handleAdd}>
            + Add New Product
          </button>
        </div>

        {message && (
          <div className="mp-message">
            <span>{message}</span>
            <button
              type="button"
              onClick={() => setMessage("")}
              aria-label="Close message"
            >
              ×
            </button>
          </div>
        )}

        <div className="mp-product-count">
          Total Products: <strong>{products.length}</strong>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <div className="mp-empty">
            <h3>No Products Found</h3>
            <p>Start by adding your first farm product.</p>
            <button type="button" className="mp-add-btn" onClick={handleAdd}>
              + Add Product
            </button>
          </div>
        ) : (
          <div className="mp-grid">
            {products.map((product, index) => (
              <div className="mp-card" key={product._id}>
                <div className="mp-image-wrapper">
                  <img src={product.img} alt={product.name} />
                </div>

                <div className="mp-card-info">
                  <h3>
                    {index + 1}. {product.name}
                  </h3>
                  <strong className="mp-price">
                    ₹{product.price} / {product.unit || "per bird"}
                  </strong>
                  <p>{product.description}</p>

                  <div className="mp-card-actions">
                    <button
                      type="button"
                      className="mp-edit"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="mp-delete"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* add / edit popup */}
      {editingProduct && (
        <div className="mp-overlay">
          <form className="mp-form" onSubmit={handleSave}>
            <div className="mp-form-heading">
              <h2>{isAdding ? "Add New Product" : "Edit Product"}</h2>
              <button type="button" className="mp-close" onClick={handleCancel}>
                ×
              </button>
            </div>

            <label>Product Name *</label>
            <input
              type="text"
              name="name"
              value={editingProduct.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />

            <label>Product Price (₹) *</label>
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              value={editingProduct.price}
              onChange={handleChange}
              placeholder="Example: 3800"
              required
            />

            <label>Price Unit</label>
            <input
              type="text"
              name="unit"
              value={editingProduct.unit}
              onChange={handleChange}
              placeholder="per bird"
            />

            <label>Product Description *</label>
            <textarea
              name="description"
              value={editingProduct.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="4"
              required
            />

            <div className="mp-image-section">
              <label>Product Image *</label>

              <div className="mp-image-buttons">
                <button
                  type="button"
                  className="mp-gallery-btn"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingImage}
                >
                  {uploadingImage ? "Uploading..." : "▦ Choose from Gallery"}
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageUpload}
                />
              </div>

              {editingProduct.img && (
                <div className="mp-preview-box">
                  <p>Selected Product Image</p>
                  <img
                    className="mp-preview"
                    src={editingProduct.img}
                    alt="Product preview"
                  />
                  <button
                    type="button"
                    className="mp-remove-image"
                    onClick={() =>
                      setEditingProduct((previous) => ({
                        ...previous,
                        img: "",
                      }))
                    }
                  >
                    Remove Selected Image
                  </button>
                </div>
              )}
            </div>

            <div className="mp-actions">
              <button
                type="submit"
                className="mp-save"
                disabled={saving || uploadingImage}
              >
                {saving
                  ? "Please wait..."
                  : isAdding
                  ? "Add Product"
                  : "Save Changes"}
              </button>
              <button type="button" className="mp-cancel" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}