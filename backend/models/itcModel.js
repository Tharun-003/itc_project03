const mongoose = require("mongoose");

const ITCSchema = new mongoose.Schema({
  invoice_no: String,
  expense_type: String,
  totalGST: Number,
  eligible: Number,
  blocked: Number,
  type: { type: String, default: "purchase" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ITCRecord", ITCSchema);
