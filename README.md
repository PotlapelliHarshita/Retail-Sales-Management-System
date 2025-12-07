📌 Retail Sales Management System
1. Overview

The Retail Sales Management System is a full-stack web application designed to process and analyze retail transaction data. It supports real-time search, filtering, sorting, and pagination to help visualize and explore customer and product sales performance efficiently. The system demonstrates production-level backend API design and modern frontend UI state management practices.

2. Tech Stack

Frontend: React.js, Axios, CSS
Backend: Node.js, Express.js, CSV-Parse
Tools: Git, VS Code, Postman

3. Search Implementation Summary

Full-text, case-insensitive search

Searchable fields: Customer Name & Phone Number

Works seamlessly with filters, sorting, and pagination

4. Filter Implementation Summary

Multi-select filters for:

Region, Gender, Product Category, Tags, Payment Method

Range filters for:

Age & Date

Filters work independently and in combination, with state preserved

5. Sorting Implementation Summary

Sorting supported by:

Date (Newest First)

Quantity

Customer Name (A–Z)

Sorting integrates with active search & filters

6. Pagination Implementation Summary

10 records per page

Next / Previous navigation

Maintains filter, search & sort state across pages

7. Setup Instructions
Backend
cd backend
npm install
npm run dev

Frontend
cd frontend
npm install
npm start

Dataset Placement
Place sales.csv in:  backend/data/sales.csv
