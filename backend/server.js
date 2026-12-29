require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const galleryRoutes = require("./routes/galleryRoutes");
const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
    ],
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("CoopFarm Backend is Running!");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/banners", require("./routes/bannerRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/gallery", galleryRoutes);
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();