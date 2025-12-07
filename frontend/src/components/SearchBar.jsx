import React from "react";

const SearchBar = ({ value, onChange }) => (
  <div className="search-bar">
    <label className="field-label">Search Customer / Phone</label>
    <input
      type="text"
      placeholder="Type a customer name or phone number"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default SearchBar;
