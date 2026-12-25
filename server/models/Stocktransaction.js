const mongoose = require("mongoose");
const stockTransactionSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    type: {
      type: String,
      enum: ["STOCK_IN", "SALE", "ADJUSTMENT"],
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    previousStock: {
      type: Number,
      required: true
    },
    updatedStock: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);
module.exports = mongoose.model(
  "StockTransaction",
  stockTransactionSchema
);