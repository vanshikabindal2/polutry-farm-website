const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
  {
    kicker: { type: String, default: "" },
    title: { type: String, required: true },
    text: { type: String, default: "" },
    img: { type: String, required: true },
    btn: { type: String, default: "Contact Us" },
    link: { type: String, default: "/contact" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Banner", bannerSchema);