import React, { useState } from "react";
import {
  FiImage,
  FiPackage,
  FiLayers,
  FiLogOut,
} from "react-icons/fi";
import ManageService from "../Pages/ManageService";
import ManageProduct from "../Pages/ManageProduct";
import "./AdminLayout.css";
import ManageBanner from "../Pages/ManageBanner";
const menuItems = [
  { id: "banner", name: "Banner", icon: FiImage },
  { id: "products", name: "Products", icon: FiPackage },
  { id: "services", name: "Our Services", icon: FiLayers },
];

export default function AdminLayout({ onLogout }) {
  const [activePage, setActivePage] = useState("banner");

  return (
    <div className="admin-layout">
      {/* Left Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>CoopFarm</h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                className={`admin-menu-btn ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => setActivePage(item.id)}
              >
                <Icon size={21} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Right Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <h2>
            {menuItems.find(
              (item) => item.id === activePage
            )?.name}
          </h2>

          <button
            type="button"
            className="admin-logout-btn"
            onClick={onLogout}
          >
            <FiLogOut size={18} />
            Logout
          </button>
        </header>

        <main className="admin-content">
         
        {activePage === "banner" && <ManageBanner />}

          {activePage === "products" && (
            <ManageProduct onLogout={onLogout} />
          )}

         {activePage === "services" && <ManageService />}
        </main>
      </div>
    </div>
  );
}