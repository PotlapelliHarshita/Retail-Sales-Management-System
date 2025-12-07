
```md
# Backend - Retail Sales Management System

## Overview
The backend is a Node.js Express REST API that loads and processes sales data from a CSV file. It handles searching, filtering, sorting, and pagination, returning structured JSON responses to the frontend.

## Tech Stack
- **Node.js**
- **Express.js**
- **csv-parse**
- **Nodemon**
- **CORS**
- **dotenv**

## Search Implementation Summary
- Supports case-insensitive search by Customer Name and Phone Number.
- Works alongside filtering and sorting.
- Implemented in service layer using string matching.

## Filter Implementation Summary
- Multi-select: Region, Gender, Category, Tags, Payment Method.
- Range: Age and Date.
- Filters are independent and combinable.
- Implemented using filtered array operations.

## Sorting Implementation Summary
- Sorts by Date (Latest), Quantity, or Customer Name (A-Z).
- Sorting preserved with active filters and search terms.

## Pagination Implementation Summary
- Limit fixed to 10 items per page.
- Returns paginated result set with metadata (page, total pages, count).
- Implemented using array slicing after filtering and sorting.

## Setup Instructions
```sh
cd backend
npm install
npm run dev
