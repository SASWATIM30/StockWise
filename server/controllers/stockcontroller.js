const Product = require("../models/Product");
const StockTransaction = require("../models/StockTransaction");
exports.addStock = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || !Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID and positive whole quantity required"
      });
    }
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    const previousStock = product.quantity;
    const updatedStock = previousStock + quantity;
    product.quantity = updatedStock;
    await product.save();
    try {
      const transaction = await StockTransaction.create({
        productId: product._id,
        type: "STOCK_IN",
        quantity,
        previousStock,
        updatedStock
      });
      res.status(201).json({
        success: true,
        message: "Stock added successfully",
        transaction,
        updatedStock
      });
    } catch (error) {
      await Product.updateOne(
        { _id: product._id, quantity: updatedStock },
        { $set: { quantity: previousStock } }
      );
      throw error;
    }
  } catch (error) {
    next(error);
  }
};
exports.getStockTransactions = async (req, res, next) => {
  try {
    const transactions = await StockTransaction.find()
      .populate("productId", "name sku")
      .sort({ createdAt: -1 });
    res.json({
      success: true,
      transactions
    });
  } catch (error) {
    next(error);
  }
};