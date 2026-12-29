
// const API_URL = "http://localhost:5000/api";
const API_URL = "https://backend-psi-six-96.vercel.app/api";
export const apiRequest = async (endpoint, options = {}) => {
  const token = sessionStorage.getItem("adminToken");

  // Check karo ki request FormData hai ya JSON
  const isFormData = options.body instanceof FormData;

  // Request headers
  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(options.headers || {}),
  };

  // Admin token add karo
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const result = await response.json();

    // Agar request successful nahi hai
    if (!response.ok) {
      if (response.status === 401) {
        sessionStorage.removeItem("adminToken");
        window.location.reload();
      }

      throw new Error(result.message || "Something went wrong.");
    }

    return result;
  } catch (error) {
    throw new Error(error.message || "Server connection failed.");
  }
};
