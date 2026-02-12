function validatePurchaseRow(row) {

  const requiredFields = [
    "invoice_no",
    "expense_type",
    "cgst",
    "sgst",
    "igst",
    "business_use"
  ];

  for (let field of requiredFields) {
    if (!row[field]) {
      return `Missing field: ${field}`;
    }
  }

  if (isNaN(row.cgst) || isNaN(row.sgst) || isNaN(row.igst)) {
    return "GST values must be numeric";
  }

  const businessUse = Number(row.business_use);

  if (businessUse < 0 || businessUse > 100) {
    return "Business use must be between 0 and 100";
  }

  return null;
}

function validateSalesRow(row) {

  const requiredFields = [
    "invoice_no",
    "cgst",
    "sgst",
    "igst"
  ];

  for (let field of requiredFields) {
    if (!row[field]) {
      return `Missing field: ${field}`;
    }
  }

  if (isNaN(row.cgst) || isNaN(row.sgst) || isNaN(row.igst)) {
    return "GST values must be numeric";
  }

  return null;
}

module.exports = {
  validatePurchaseRow,
  validateSalesRow
};
