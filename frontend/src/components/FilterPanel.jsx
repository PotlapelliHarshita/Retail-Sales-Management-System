import React from "react";

const FilterPanel = ({
  options,
  filters,
  onToggle,
  onFieldChange,
  onClear
}) => {
  const renderCheckboxGroup = (label, key, values) => (
    <div className="filter-group">
      <p className="filter-title">{label}</p>
      <div className="filter-options">
        {values.map((v) => (
          <label key={v} className="checkbox">
            <input
              type="checkbox"
              checked={filters[key].includes(v)}
              onChange={() => onToggle(key, v)}
            />
            <span>{v}</span>
          </label>
        ))}
        {values.length === 0 && (
          <span className="muted">No values detected from dataset</span>
        )}
      </div>
    </div>
  );

  return (
    <aside className="filter-panel">
      <div className="filter-panel-header">
        <h3>Filters</h3>
        <button className="link-button" onClick={onClear}>
          Clear all
        </button>
      </div>

      {renderCheckboxGroup("Customer Region", "regions", options.regions)}
      {renderCheckboxGroup("Gender", "genders", options.genders)}
      {renderCheckboxGroup(
        "Product Category",
        "categories",
        options.categories
      )}
      {renderCheckboxGroup("Tags", "tags", options.tags)}
      {renderCheckboxGroup(
        "Payment Method",
        "paymentMethods",
        options.paymentMethods
      )}

      <div className="filter-group">
        <p className="filter-title">Age Range</p>
        <div className="range-inputs">
          <input
            type="number"
            placeholder="Min"
            value={filters.ageMin}
            onChange={(e) => onFieldChange("ageMin", e.target.value)}
          />
          <span>—</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.ageMax}
            onChange={(e) => onFieldChange("ageMax", e.target.value)}
          />
        </div>
        <small className="muted">
          If min &gt; max, backend automatically swaps them.
        </small>
      </div>

      <div className="filter-group">
        <p className="filter-title">Date Range</p>
        <div className="range-inputs">
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => onFieldChange("dateFrom", e.target.value)}
          />
          <span>—</span>
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => onFieldChange("dateTo", e.target.value)}
          />
        </div>
      </div>
    </aside>
  );
};

export default FilterPanel;
