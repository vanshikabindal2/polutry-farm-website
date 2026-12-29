
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const galleryRoutes = require("./routes/galleryRoutes");

const app = express();

// Allowed Frontend and Admin URLs. Store origins without trailing slashes because
// browsers send the Origin header in that form.
const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://localhost:5174",
  "https://frontend-zdye.vercel.app",
  "https://admin-lyart-two-97.vercel.app",
]);

const isAllowedOrigin = (origin) => {
  if (allowedOrigins.has(origin)) return true;

  try {
    const { hostname, protocol } = new URL(origin);
    const isProjectPreview =
      hostname.startsWith("frontend-zdye-") || hostname.startsWith("admin-");

    return (
      protocol === "https:" &&
      isProjectPreview &&
      hostname.endsWith("-vanshikabindal2s-projects.vercel.app")
    );
  } catch {
    return false;
  }
};

// CORS Configuration
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || isAllowedOrigin(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],

    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Route
app.get("/", (req, res) => {
  res.send("CoopFarm Backend is Running!");
});

// API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/banners", require("./routes/bannerRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/gallery", galleryRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
