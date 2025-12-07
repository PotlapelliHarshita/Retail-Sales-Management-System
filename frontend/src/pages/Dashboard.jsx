import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import SortDropdown from "../components/SortDropdown.jsx";
import PaginationControls from "../components/PaginationControls.jsx";
import TransactionTable from "../components/TransactionTable.jsx";
import useFilters from "../hooks/useFilters.js";
import { fetchSales, fetchFilterOptions } from "../services/api.js";

const Dashboard = () => {
  const [search, setSearch] = useState("");
  const { filters, toggleMultiSelect, updateField, clearAll } = useFilters();
  const [sort, setSort] = useState({
    sortBy: "date",
    sortOrder: "desc",
  });
  const [page, setPage] = useState(1);

  const [options, setOptions] = useState({
    regions: [],
    genders: [],
    categories: [],
    tags: [],
    paymentMethods: [],
  });

  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({
    page: 1,
    totalPages: 1,
    totalItems: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchFilterOptions();
        setOptions(data);
      } catch (e) {
        console.error("Error loading filters", e);
      }
    })();
  }, []);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await fetchSales({
          search,
          filters,
          sort,
          page,
          limit: 10,
        });

        setRows(data.data);
        setMeta({
          page: data.page,
          totalPages: data.totalPages,
          totalItems: data.totalItems,
        });
      } catch (e) {
        console.error("Error loading sales", e);
        setError("Unable to load sales data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [search, filters, sort, page]);

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleSortChange = (nextSort) => {
    setSort(nextSort);
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
  };

  const handleClearFilters = () => {
    clearAll();
    setPage(1);
  };

return (
  <div className="dashboard">
    <section className="content-row">
      {/* LEFT SIDE: All filters inside one box */}
      <aside className="filters-card">
        <div className="filters-card-header">
          <SearchBar value={search} onChange={handleSearchChange} />
          <SortDropdown sort={sort} onChange={handleSortChange} />
        </div>

        <FilterPanel
          options={options}
          filters={filters}
          onToggle={toggleMultiSelect}
          onFieldChange={updateField}
          onClear={handleClearFilters}
        />
      </aside>

      {/* RIGHT SIDE: Table */}
      <section className="table-section">
        {error && <div className="error-banner">{error}</div>}

        <TransactionTable rows={rows} loading={loading} />

        <footer className="table-footer">
          <div className="muted">
            Showing {rows.length} of {meta.totalItems} transactions
          </div>
          <PaginationControls
            page={meta.page}
            totalPages={meta.totalPages}
            onPageChange={handlePageChange}
          />
        </footer>
      </section>
    </section>
  </div>
);
};

export default Dashboard;



