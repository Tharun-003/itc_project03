const mongoose = require("mongoose");

const SalesSchema = new mongoose.Schema({
    invoice_no: String,
    outputGST: Number,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("SalesRecord", SalesSchema);
