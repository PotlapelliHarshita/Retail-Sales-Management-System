import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

export async function fetchSales({ search, filters, sort, page, limit = 10 }) {
  const params = new URLSearchParams();

  if (search) params.append("search", search);

  if (filters.regions.length)
    params.append("regions", filters.regions.join(","));
  if (filters.genders.length)
    params.append("genders", filters.genders.join(","));
  if (filters.categories.length)
    params.append("categories", filters.categories.join(","));
  if (filters.tags.length) params.append("tags", filters.tags.join(","));
  if (filters.paymentMethods.length)
    params.append("paymentMethods", filters.paymentMethods.join(","));

  if (filters.ageMin) params.append("ageMin", filters.ageMin);
  if (filters.ageMax) params.append("ageMax", filters.ageMax);

  if (filters.dateFrom) params.append("dateFrom", filters.dateFrom);
  if (filters.dateTo) params.append("dateTo", filters.dateTo);

  if (sort.sortBy) params.append("sortBy", sort.sortBy);
  if (sort.sortOrder) params.append("sortOrder", sort.sortOrder);

  params.append("page", page);
  params.append("limit", limit);

  const res = await api.get(`/sales?${params.toString()}`);
  return res.data;
}
export async function fetchFilterOptions() {
  const res = await api.get("/sales/filters");
  return res.data;
}

export default api;


