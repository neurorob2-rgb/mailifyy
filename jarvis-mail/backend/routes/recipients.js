const express = require("express");
const multer = require("multer");
const XLSX = require("xlsx");

const router = express.Router();

// Upload configuration
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
  fileFilter: (req, file, cb) => {
    const allowedExtensions = [".csv", ".xlsx", ".xls"];
    const extension = require("path")
      .extname(file.originalname)
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      return cb(
        new Error("Only CSV, XLSX and XLS files are supported.")
      );
    }

    cb(null, true);
  },
});

// Split multiple email addresses
function splitEmails(value) {
  if (!value) return [];

  return String(value)
    .split(/[,;\n]+/)
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

// Email validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Normalize Excel column names
function normalizeHeader(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_\-\s]/g, "");
}

// Find a column using possible names
function findColumn(headers, aliases) {
  return headers.findIndex((header) =>
    aliases.includes(normalizeHeader(header))
  );
}

// Preview uploaded recipients
router.post("/preview", upload.single("file"), async (req, res) => {
  try {
    // Check Google login
    if (!req.session?.googleAccount) {
      return res.status(401).json({
        success: false,
        message: "Please connect your Google account first.",
      });
    }

    // Check uploaded file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a CSV or Excel file.",
      });
    }

    // Read Excel or CSV
    const workbook = XLSX.read(req.file.buffer, {
      type: "buffer",
    });

    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];

    if (!firstSheet) {
      return res.status(400).json({
        success: false,
        message: "The uploaded file is empty.",
      });
    }

    const rows = XLSX.utils.sheet_to_json(firstSheet, {
      header: 1,
      defval: "",
      raw: false,
    });

    if (rows.length < 2) {
      return res.status(400).json({
        success: false,
        message: "The file must contain a header and at least one data row.",
      });
    }

    const headers = rows[0];

    // Detect columns
    const nameIndex = findColumn(headers, [
      "name",
      "fullname",
      "recipientname",
    ]);

    const toIndex = findColumn(headers, [
      "to",
      "email",
      "emailaddress",
      "recipient",
      "recipients",
    ]);

    const ccIndex = findColumn(headers, [
      "cc",
      "ccemail",
      "ccemails",
    ]);

    const bccIndex = findColumn(headers, [
      "bcc",
      "bccemail",
      "bccemails",
    ]);

    if (toIndex === -1) {
      return res.status(400).json({
        success: false,
        message:
          "To column not found. Please use To, Email or Email Address.",
      });
    }

    const recipients = [];
    const invalidRows = [];

    let totalRows = 0;

    // Process every Excel row
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];

      const name =
        nameIndex !== -1 ? String(row[nameIndex] || "").trim() : "";

      const toEmails = splitEmails(row[toIndex]);
      const ccEmails =
        ccIndex !== -1 ? splitEmails(row[ccIndex]) : [];

      const bccEmails =
        bccIndex !== -1 ? splitEmails(row[bccIndex]) : [];

      // Ignore completely empty rows
      if (
        !name &&
        toEmails.length === 0 &&
        ccEmails.length === 0 &&
        bccEmails.length === 0
      ) {
        continue;
      }

      totalRows++;

      const rowErrors = [];

      if (toEmails.length === 0) {
        rowErrors.push("At least one To email address is required.");
      }

      const allEmails = [
        ...toEmails.map((email) => ({ email, type: "To" })),
        ...ccEmails.map((email) => ({ email, type: "CC" })),
        ...bccEmails.map((email) => ({ email, type: "BCC" })),
      ];

      allEmails.forEach(({ email, type }) => {
        if (!isValidEmail(email)) {
          rowErrors.push(`Invalid ${type} email address: ${email}`);
        }
      });

      // Do not create jobs for an invalid row
      if (rowErrors.length > 0) {
        invalidRows.push({
          row: i + 1,
          name,
          errors: rowErrors,
        });

        continue;
      }

      // Remove repeated addresses within this row
      const uniqueToEmails = [...new Set(toEmails)];

      // Create one separate email job for every To address
      uniqueToEmails.forEach((email, index) => {
        recipients.push({
          id: `${i + 1}-${index + 1}`,
          rowNumber: i + 1,
          name,
          email,
          to: email,
          cc: ccEmails,
          bcc: bccEmails,
        });
      });
    }

    if (recipients.length === 0) {
      // Maximum individual email recipients
if (recipients.length > 200) {
  return res.status(400).json({
    success: false,
    message:
      `This file contains ${recipients.length} individual recipients. Maximum allowed is 200.`,
    totalEmails: recipients.length,
  });
}
      return res.status(400).json({
        success: false,
        message: "No valid email recipients found.",
        invalidRows,
      });
    }

    return res.json({
      success: true,

      message: "Recipients imported successfully.",

      totalRows,

      totalEmails: recipients.length,

      validCount: recipients.length,

      invalidCount: invalidRows.length,

      recipients,

      invalidRows,
    });
  } catch (error) {
    console.error("Recipient preview error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to process the uploaded file.",
    });
  }
});

// Multer error handling
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message:
        error.code === "LIMIT_FILE_SIZE"
          ? "File size cannot exceed 5 MB."
          : error.message,
    });
  }

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  next();
});

module.exports = router;