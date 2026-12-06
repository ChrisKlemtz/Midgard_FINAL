const mongoose = require("mongoose");

const ContactRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    fileUrl: String,
    cloudinaryId: String,
    done: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ContactRequest", ContactRequestSchema);
