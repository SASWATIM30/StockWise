const Product = require("../models/Product");
const Sale = require("../models/Sale");
const StockTransaction = require("../models/StockTransaction");
exports.getDashboard = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments();
    const inventory = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalValue: {
            $sum: { $multiply: ["$quantity", "$purchasePrice"] }
          }
        }
      }
    ]);
    const lowStockProducts = await Product.find({
      $expr: {
        $lte: ["$quantity", "$minStock"]
      }
    }).sort({ quantity: 1 });
    const sales = await Sale.aggregate([
      {
        $group: {
          _id: null,
          totalSales: { $sum: "$totalAmount" },
          totalUnitsSold: { $sum: "$quantitySold" }
        }
      }
    ]);
    const recentSales = await Sale.find()
      .sort({ createdAt: -1 })
      .limit(5);
    const recentTransactions = await StockTransaction.find()
      .populate("productId", "name sku")
      .sort({ createdAt: -1 })
      .limit(5);
    res.json({
      success: true,
      statistics: {
        totalProducts,
        inventoryValue: inventory[0]?.totalValue || 0,
        totalSales: sales[0]?.totalSales || 0,
        totalUnitsSold: sales[0]?.totalUnitsSold || 0,
        lowStockCount: lowStockProducts.length
      },
      lowStockProducts,
      recentSales,
      recentTransactions
    });
  } catch (error) {
    next(error);
  }
};