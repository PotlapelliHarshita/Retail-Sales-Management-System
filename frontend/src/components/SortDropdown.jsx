import React from "react";

const SortDropdown = ({ sort, onChange }) => {
  const handleSortChange = (e) => {
    const [sortBy, sortOrder] = e.target.value.split(":");
    onChange({ sortBy, sortOrder });
  };

  const value = `${sort.sortBy}:${sort.sortOrder}`;

  return (
    <div className="sort-dropdown">
      <label className="field-label">Sort By</label>
      <select value={value} onChange={handleSortChange}>
        <option value="date:desc">Date (Newest First)</option>
        <option value="quantity:desc">Quantity (High → Low)</option>
        <option value="quantity:asc">Quantity (Low → High)</option>
        <option value="customerName:asc">Customer Name (A–Z)</option>
        <option value="customerName:desc">Customer Name (Z–A)</option>
      </select>
    </div>
  );
};

export default SortDropdown;
