const fs = require("fs");
const csv = require("csv-parser");
const multer = require("multer");

const calculateITC = require("../services/itcCalculator");
const calculateSalesGST = require("../services/salesCalculator");

const {
  validatePurchaseRow,
  validateSalesRow
} = require("../services/validationService");

const ITCRecord = require("../models/itcModel");
const SalesRecord = require("../models/salesModel");

const getReply = require("../chatbot/gstChatbot");

const upload = multer({ dest: "uploads/" });

/* =====================================================
   PURCHASE DATASET UPLOAD
===================================================== */

exports.uploadPurchase = [
  upload.single("file"),
  async (req, res) => {

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    let totalEligible = 0;
    let totalBlocked = 0;
    let processedRows = 0;

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", async (row) => {

        const error = validatePurchaseRow(row);

        if (error) {
          console.log("Invalid Purchase Row:", error);
          return; // Skip invalid row
        }

        const result = calculateITC(row);

        totalEligible += result.eligible;
        totalBlocked += result.blocked;
        processedRows++;

        await ITCRecord.create({
          invoice_no: row.invoice_no,
          expense_type: row.expense_type,
          totalGST: result.totalGST,
          eligible: result.eligible,
          blocked: result.blocked
        });
      })
      .on("end", () => {

        res.json({
          message: "Purchase dataset processed successfully",
          processedRows,
          totalEligible,
          totalBlocked
        });
      })
      .on("error", (err) => {
        res.status(500).json({ error: "Error processing purchase file" });
      });
  }
];


/* =====================================================
   SALES DATASET UPLOAD
===================================================== */

exports.uploadSales = [
  upload.single("file"),
  async (req, res) => {

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    let totalOutputGST = 0;
    let processedRows = 0;

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", async (row) => {

        const error = validateSalesRow(row);

        if (error) {
          console.log("Invalid Sales Row:", error);
          return; // Skip invalid row
        }

        const outputGST = calculateSalesGST(row);
        totalOutputGST += outputGST;
        processedRows++;

        await SalesRecord.create({
          invoice_no: row.invoice_no,
          outputGST
        });
      })
      .on("end", () => {

        res.json({
          message: "Sales dataset processed successfully",
          processedRows,
          totalOutputGST
        });
      })
      .on("error", (err) => {
        res.status(500).json({ error: "Error processing sales file" });
      });
  }
];


/* =====================================================
   DASHBOARD SUMMARY API
===================================================== */

exports.getDashboard = async (req, res) => {

  try {

    const purchaseRecords = await ITCRecord.find();
    const salesRecords = await SalesRecord.find();

    const totalEligible = purchaseRecords.reduce(
      (sum, r) => sum + r.eligible, 0
    );

    const totalBlocked = purchaseRecords.reduce(
      (sum, r) => sum + r.blocked, 0
    );

    const totalOutputGST = salesRecords.reduce(
      (sum, r) => sum + r.outputGST, 0
    );

    const netGST = totalOutputGST - totalEligible;

    res.json({
      totalEligible,
      totalBlocked,
      totalOutputGST,
      netGST,
      purchaseRecords,
      salesRecords
    });

  } catch (err) {
    res.status(500).json({ error: "Error fetching dashboard data" });
  }
};


/* =====================================================
   CHATBOT API
===================================================== */

exports.chatbot = (req, res) => {

  const question = req.query.q || "";
  const reply = getReply(question);

  res.json({ reply });
};
