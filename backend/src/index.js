// backend/src/index.js
const express = require("express");
const cors = require("cors");
const salesRoutes = require("./routes/salesRoutes"); // IMPORTANT: ./routes/salesRoutes
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Mount the sales routes
app.use("/api", salesRoutes);

app.get("/", (req, res) => {
  res.send("Retail Sales Management API is running");
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});
