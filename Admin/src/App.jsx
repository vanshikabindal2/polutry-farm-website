
import React, { useState } from "react";
import Login from "./Pages/Login";
import AdminLayout from "./components/AdminLayout";

export default function App() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem("adminToken")
  );

  const handleLogin = (newToken) => {
    setToken(newToken);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    setToken(null);
  };

  return (
    <>
      {token ? (
        <AdminLayout onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </>
  );
}
