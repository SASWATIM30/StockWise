const Product = require("../models/Product");
const Sale = require("../models/Sale");
const StockTransaction = require("../models/StockTransaction");
exports.createSale = async (req, res, next) => {
  try {
    const { productId, quantitySold } = req.body;
    if (!productId || !Number.isInteger(quantitySold) || quantitySold < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID and positive whole quantity are required"
      });
    }
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    if (product.quantity < quantitySold) {
      return res.status(400).json({
        success: false,
        message: "Insufficient stock available"
      });
    }
    const previousStock = product.quantity;
    const updatedStock = previousStock - quantitySold;
    product.quantity = updatedStock;
    await product.save();
    try {
      const totalAmount = quantitySold * product.sellingPrice;
      const sale = await Sale.create({
        productId: product._id,
        productName: product.name,
        quantitySold,
        sellingPrice: product.sellingPrice,
        totalAmount
      });
      await StockTransaction.create({
        productId: product._id,
        type: "SALE",
        quantity: quantitySold,
        previousStock,
        updatedStock
      });
      res.status(201).json({
        success: true,
        message: "Sale recorded successfully",
        sale,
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
exports.getSales = async (req, res, next) => {
  try {
    const sales = await Sale.find()
      .sort({ createdAt: -1 })
      .populate("productId", "name sku");
    res.json({
      success: true,
      count: sales.length,
      sales
    });
  } catch (error) {
    next(error);
  }
};