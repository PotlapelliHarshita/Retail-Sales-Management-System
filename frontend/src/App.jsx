// src/App.jsx
import React from "react";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-inner">
          <div className="app-logo">
            <div className="app-logo-dot" />
            <div className="app-logo-text">
              <h1>Retail Sales Management</h1>
              <span>Search • Filter • Sort • Analyze</span>
            </div>
          </div>
          <div className="app-header-metrics">
            <div className="metric-pill">Live dataset</div>
            <div className="metric-pill">Page size: 10</div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;




