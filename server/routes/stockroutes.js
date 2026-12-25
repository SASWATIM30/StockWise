const express = require("express");
const router = express.Router();
const {
  addStock,
  getStockTransactions
} = require("../controllers/stockController");
router.post("/", addStock);
router.get("/", getStockTransactions);
module.exports = router;