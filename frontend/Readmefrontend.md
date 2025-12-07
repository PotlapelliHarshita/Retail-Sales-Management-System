# Frontend - Retail Sales Management System

## Overview
The frontend is a React-based analytical dashboard that allows users to search, filter, sort, and paginate retail sales records. It communicates with the backend API using Axios and provides a clean and responsive UI for data exploration.

## Tech Stack
- **React + Vite**
- **Axios**
- **JavaScript / ES6**
- **CSS (Global Styling)**

## Search Implementation Summary
- Full-text search on Customer Name and Phone Number.
- Search is case-insensitive and updates results dynamically.
- Works together with filters, sorting, and pagination.

## Filter Implementation Summary
- Supports multi-select filters (Region, Gender, Category, Tags, Payment Method).
- Supports range filters (Age Range, Date Range).
- Maintains filter state across refresh and page navigation.

## Sorting Implementation Summary
- Sortable fields: Date (Newest First), Quantity, and Customer Name (A–Z).
- Sorting works simultaneously with search and filters.

## Pagination Implementation Summary
- Displays 10 records per page.
- Supports Next/Previous navigation.
- Page state preserved across operations.

## Setup Instructions
```sh
cd frontend
npm install
npm run dev
