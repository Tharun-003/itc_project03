const rules = require("../rules/gstRules");

function calculateITC(row) {
  const totalGST =
    Number(row.cgst) +
    Number(row.sgst) +
    Number(row.igst);

  const expense = row.expense_type.toLowerCase();
  const rule = rules[expense];

  let eligible = 0;
  let blocked = 0;

  if (rule === "FULL") {
    eligible = totalGST;
  } else if (rule === "BLOCKED") {
    blocked = totalGST;
  } else if (rule === "PARTIAL") {
    eligible = totalGST * (row.business_use / 100);
    blocked = totalGST - eligible;
  }

  return { totalGST, eligible, blocked };
}

module.exports = calculateITC;
