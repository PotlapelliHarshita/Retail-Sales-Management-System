const { loadSalesData } = require("../utils/csvLoader");

const salesData = loadSalesData();

function getFilterOptions() {
  const sets = {
    regions: new Set(),
    genders: new Set(),
    categories: new Set(),
    tags: new Set(),
    paymentMethods: new Set()
  };

  salesData.forEach((row) => {
    if (row["Customer Region"]) sets.regions.add(row["Customer Region"]);
    if (row["Gender"]) sets.genders.add(row["Gender"]);
    if (row["Product Category"])
      sets.categories.add(row["Product Category"]);
    if (row["Payment Method"])
      sets.paymentMethods.add(row["Payment Method"]);

    if (row["Tags"]) {
      row["Tags"]
        .split(/[,;]+/)
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((t) => sets.tags.add(t));
    }
  });

  return {
    regions: Array.from(sets.regions),
    genders: Array.from(sets.genders),
    categories: Array.from(sets.categories),
    tags: Array.from(sets.tags),
    paymentMethods: Array.from(sets.paymentMethods)
  };
}

function querySales({
  search,
  regions = [],
  genders = [],
  ageMin,
  ageMax,
  categories = [],
  tags = [],
  paymentMethods = [],
  dateFrom,
  dateTo,
  sortBy = "date",
  sortOrder = "desc",
  page = 1,
  limit = 10
}) {
  const normalizedSearch = (search || "").toLowerCase().trim();
  const selectedRegions = toArray(regions);
  const selectedGenders = toArray(genders);
  const selectedCategories = toArray(categories);
  const selectedTags = toArray(tags);
  const selectedMethods = toArray(paymentMethods);

  let minAge = ageMin ? Number(ageMin) : null;
  let maxAge = ageMax ? Number(ageMax) : null;

  if (minAge && maxAge && minAge > maxAge) {
    [minAge, maxAge] = [maxAge, minAge];
  }

  let fromDate = dateFrom ? new Date(dateFrom) : null;
  let toDateObj = dateTo ? new Date(dateTo) : null;
  if (fromDate && toDateObj && fromDate > toDateObj) {
    [fromDate, toDateObj] = [toDateObj, fromDate];
  }

  let result = salesData.filter((row) => {
    if (normalizedSearch) {
      const name = (row["Customer Name"] || "").toLowerCase();
      const phone = (row["Phone Number"] || "").toLowerCase();
      if (!name.includes(normalizedSearch) && !phone.includes(normalizedSearch)) {
        return false;
      }
    }

    if (selectedRegions.length > 0 && !selectedRegions.includes(row["Customer Region"])) {
      return false;
    }

    if (selectedGenders.length > 0 && !selectedGenders.includes(row["Gender"])) {
      return false;
    }

    if (minAge !== null || maxAge !== null) {
      const ageValue = Number(row["Age"]);
      if (Number.isNaN(ageValue)) return false;

      if (minAge !== null && ageValue < minAge) return false;
      if (maxAge !== null && ageValue > maxAge) return false;
    }

    if (selectedCategories.length > 0 && !selectedCategories.includes(row["Product Category"])) {
      return false;
    }

    if (selectedTags.length > 0) {
      const rowTags = (row["Tags"] || "")
        .split(/[,;]+/)
        .map((t) => t.trim());

      const hasAnyTag = selectedTags.some((tag) => rowTags.includes(tag));
      if (!hasAnyTag) return false;
    }

    if (
      selectedMethods.length > 0 &&
      !selectedMethods.includes(row["Payment Method"])
    ) {
      return false;
    }

    if (fromDate || toDateObj) {
      const rowDate = new Date(row["Date"]);
      if (Number.isNaN(rowDate.getTime())) return false;

      if (fromDate && rowDate < fromDate) return false;
      if (toDateObj && rowDate > toDateObj) return false;
    }

    return true;
  });

  const sortMultiplier = sortOrder === "asc" ? 1 : -1;

  result.sort((a, b) => {
    if (sortBy === "date") {
      const da = new Date(a["Date"]);
      const db = new Date(b["Date"]);
      return (da - db) * sortMultiplier;
    }

    if (sortBy === "quantity") {
      const qa = Number(a["Quantity"]);
      const qb = Number(b["Quantity"]);
      return (qa - qb) * sortMultiplier;
    }

    if (sortBy === "customerName") {
      const na = (a["Customer Name"] || "").toLowerCase();
      const nb = (b["Customer Name"] || "").toLowerCase();
      if (na < nb) return -1 * sortMultiplier;
      if (na > nb) return 1 * sortMultiplier;
      return 0;
    }

    return 0;
  });

  const totalItems = result.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  const safePage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (safePage - 1) * limit;
  const end = start + limit;

  const paged = result.slice(start, end);

  return {
    data: paged,
    page: safePage,
    limit,
    totalItems,
    totalPages
  };
}

function toArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

module.exports = {
  querySales,
  getFilterOptions
};
