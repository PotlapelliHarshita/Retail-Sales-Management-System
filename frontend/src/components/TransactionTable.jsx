import React from "react";
import { formatCurrency, formatDate } from "../utils/formatters";

const TransactionTable = ({ rows, loading }) => {
  if (loading) {
    return (
      <div className="table-wrapper">
        <p className="muted">Loading transactions...</p>
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className="table-wrapper">
        <p className="muted">
          No results found. Try changing search, filters, or sort.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Product</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Final Amount</th>
            <th>Payment</th>
            <th>Order Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={`${row["Customer ID"]}-${idx}`}>
              <td>{formatDate(row["Date"])}</td>
              <td>{row["Customer Name"]}</td>
              <td>{row["Phone Number"]}</td>
              <td>{row["Customer Region"]}</td>
              <td>{row["Product Name"]}</td>
              <td>{row["Product Category"]}</td>
              <td>{row["Quantity"]}</td>
              <td>{formatCurrency(row["Final Amount"])}</td>
              <td>{row["Payment Method"]}</td>
              <td>{row["Order Status"]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
