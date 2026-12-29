
import React, { useEffect, useState } from "react";
import "./Product.css";

const heroBg =
  "https://images.unsplash.com/photo-1779817272773-0ad582159066?q=80&w=1331&auto=format&fit=crop";

// const API_URL = "http://localhost:5000/api";
 const API_URL = "https://backend-psi-six-96.vercel.app/api";
const perks = [
  { icon: "✔", text: "High Quality Products" },
  { icon: "🤝", text: "Trusted & Reliable Farm" },
  { icon: "♥", text: "Healthy & Nutritious Poultry" },
];

function ProductCard({ product }) {
  const message = `Hello, I am interested in ${product.name}. Please share more details.`;

  return (
    <div className="rpf-card">
      <div className="rpf-card-img">
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
        />
      </div>

      <div className="rpf-card-info">
        <h3>{product.name}</h3>

        <span className={`rpf-badge ${product.price ? "rpf-dark" : "rpf-light"}`}>
          {product.price
            ? `₹${Number(product.price).toLocaleString("en-IN")} ${
                product.unit ? `/ ${product.unit}` : ""
              }`
            : "Best price on request"}
        </span>

        <p>{product.description}</p>

        <a
          className="rpf-enquire-btn"
          href={`https://wa.me/?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire
          <span className="rpf-arrow">→</span>
        </a>
      </div>
    </div>
  );
}

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/products`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error("Products could not be loaded");
        }

        setProducts(result.data || []);
      } catch (error) {
        console.log("Error:", error.message);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  return (
    <div className="rpf">

      <section className="rpf-hero">
        <img
          className="rpf-hero-bg"
          src={heroBg}
          alt="Poultry farm"
        />

        <div className="rpf-hero-overlay"></div>

        <div className="rpf-hero-content">
          <h1>Products</h1>

          <div className="rpf-crumb">
            <a href="/">Home</a>
            <span>›</span>
            <span>Products</span>
          </div>
        </div>
      </section>

      <main className="rpf-products">
        {loading ? (
          <p>Loading products...</p>
        ) : products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))
        ) : (
          <p>No products available right now.</p>
        )}
      </main>

      <footer className="rpf-footer">
        <ul>
          {perks.map((perk) => (
            <li key={perk.text}>
              <span className="rpf-perk-icon">{perk.icon}</span>
              {perk.text}
            </li>
          ))}
        </ul>

        <div className="rpf-footer-note">
          Your Trusted Poultry Partner
        </div>
      </footer>

    </div>
  );
}
