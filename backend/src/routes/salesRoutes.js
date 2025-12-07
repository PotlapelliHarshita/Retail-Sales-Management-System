// backend/src/routes/salesRoutes.js
const express = require("express");
const { getSales, getFilters } = require("../controllers/salesController");

const router = express.Router();

router.get("/sales", getSales);
router.get("/sales/filters", getFilters);

module.exports = router;
