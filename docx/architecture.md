Retail Sales Management System – Architecture & System Design Document
1. System Overview
The Retail Sales Management System is a full-stack analytical web application designed to process, visualize, and manage retail sales data stored in a CSV dataset.
It provides rich features such as search, multi-select filtering, sorting, and pagination to enable efficient exploration of transactional datasets from different business dimensions, such as customer, product, order, sales, and payment.
This system simulates a real-time retail dashboard used for business analytics and modern sales performance tracking.
________________________________________
2. Backend Architecture
The backend is implemented using Node.js and Express.js, structured using a layered architecture, separating routes, controllers, services, and utilities.
Key Responsibilities
•	Load and parse large retail sales dataset from CSV format into structured objects.
•	Process full-text search on customer name and phone.
•	Handle multi-select filtering (region, gender, category, tags, payment method).
•	Apply numeric range filters (age, date range).
•	Support sorting by date, quantity, and customer name.
•	Provide pagination (page, limit) to optimize performance.
•	Expose clean REST API endpoints for the frontend.
Technologies Used
Component	Technology
Runtime	Node.js
Framework	Express.js
Data Processing	csv-parse
Development	Nodemon
Security / Access	CORS
Configuration	dotenv
Backend API Endpoints
Method	Endpoint	Description
GET	/api/sales	Returns filtered, sorted, paginated sales data
GET	/api/sales/filters	Returns distinct filter values for UI dropdowns
________________________________________
3. Frontend Architecture
The frontend is built using React with Vite, using reusable components and controlled UI state.
Responsibilities
•	Capture user interactions (search, filters, sort, pagination)
•	Communicate with backend API via Axios service layer
•	Update UI dynamically based on returned data
•	Render a clean analytical dashboard including filters and data table
React Components
Component	Purpose
SearchBar	Full-text search input (customer name, phone)
FilterPanel	Multi-select filters + date & age range
SortDropdown	Sorting logic control
TransactionTable	Paginated table display of sales data
PaginationControls	Next/prev navigation
Dashboard Page	Controls all UI state and API requests
________________________________________
4. Data Flow
Application Request-Response Cycle
[User UI / React Page]
            |
            v
      [Axios API Service]
            |
            v
  [Node.js Express Backend]
            |
            v
   [CSV Dataset / Database]
            |
            v
   [Processed JSON Response]
            |
            v
[Updated Table Data in UI]
Flow Explanation
1.	User updates search/filter/sort/page in UI
2.	React Dashboard compiles parameters and calls backend
3.	Backend business service processes:
o	filtering
o	sorting
o	pagination
4.	Backend responds with JSON {data, total, page}
5.	Table updates automatically in UI
________________________________________
5. Folder Structure
root/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── utils/
│   │   └── index.js
│   ├── data/sales.csv
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── docs/
    └── architecture.md
________________________________________
6. Module Responsibilities
Module	Responsibility
Controller	Handle requests & responses
Service	Filtering, search, sorting & pagination core logic
Routes	Endpoint mapping
CSV Loader	Load and normalize dataset
API.js	Frontend-backend communication
useFilters.js	Manage UI filter state
Table Component	Display sales results
Filter Panel	Select filter criteria
Pagination	Page navigation
________________________________________
7. Technology Stack Summary
Frontend
•	React
•	Vite
•	Axios
•	HTML / CSS / JavaScript
Backend
•	Node.js
•	Express.js
•	CSV-Parse
•	CORS
•	dotenv
________________________________________
8. Conclusion
The Retail Sales Management System demonstrates a production-grade architecture with separation of concerns, modularity, reusable UI components, and efficient processing of structured sales datasets. It aligns with real-world data analytics systems used in dashboards across e-commerce, retail, finance & enterprise analytics.

