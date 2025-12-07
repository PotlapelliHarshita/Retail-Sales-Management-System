const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse/sync");

function loadSalesData() {
  const filePath = path.join(__dirname, "..", "..", "data", "sales.csv")

  const fileContent = fs.readFileSync(filePath);
  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true
  });

  return records;
}

module.exports = { loadSalesData };

