const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, default: "Poultry" },
    text: { type: String, required: true },
    img: { type: String, required: true },
    link: { type: String, default: "#" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);