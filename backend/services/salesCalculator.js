function calculateSalesGST(row) {

  const outputGST =
    Number(row.cgst || 0) +
    Number(row.sgst || 0) +
    Number(row.igst || 0);

  return outputGST;
}

module.exports = calculateSalesGST;
