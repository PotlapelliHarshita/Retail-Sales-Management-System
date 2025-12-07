import { useState } from "react";

export default function useFilters() {
  const [filters, setFilters] = useState({
    regions: [],
    genders: [],
    categories: [],
    tags: [],
    paymentMethods: [],
    ageMin: "",
    ageMax: "",
    dateFrom: "",
    dateTo: ""
  });

  function toggleMultiSelect(key, value) {
    setFilters((prev) => {
      const current = new Set(prev[key]);
      if (current.has(value)) current.delete(value);
      else current.add(value);
      return { ...prev, [key]: Array.from(current) };
    });
  }

  function updateField(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function clearAll() {
    setFilters({
      regions: [],
      genders: [],
      categories: [],
      tags: [],
      paymentMethods: [],
      ageMin: "",
      ageMax: "",
      dateFrom: "",
      dateTo: ""
    });
  }

  return { filters, toggleMultiSelect, updateField, clearAll };
}
