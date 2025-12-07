const { querySales, getFilterOptions } = require("../services/salesService");
async function getSales(req, res) {
  try {
    const {
      search,
      regions,
      genders,
      ageMin,
      ageMax,
      categories,
      tags,
      paymentMethods,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      page,
      limit
    } = req.query;
    const result = querySales({
      search,
      regions,
      genders,
      ageMin,
      ageMax,
      categories,
      tags,
      paymentMethods,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      page,
      limit: limit ? Number(limit) : 10
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching sales" });
  }
}
async function getFilters(req, res) {
  try {
    const options = getFilterOptions();
    res.json(options);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching filters" });
  }
}
module.exports = {
  getSales,
  getFilters
};
