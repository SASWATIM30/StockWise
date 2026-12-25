import { useEffect, useState } from "react";
import {
  Package,
  IndianRupee,
  AlertTriangle,
  ShoppingBag
} from "lucide-react";
import api from "../services/api";
import StatCard from "../components/StatCard";
const Dashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/dashboard");
        setData(response.data);
      } catch (err) {
        setError("Unable to load dashboard data.");
      }
    };
    fetchDashboard();
  }, []);
  if (error) return <p>{error}</p>;
  if (!data) return <p>Loading dashboard...</p>;
  const stats = data.statistics;
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your inventory overview.</p>
        </div>
      </div>
      <div className="stats-grid">
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          icon={Package}
          color="#3B82F6"
        />
        <StatCard
          title="Inventory Value"
          value={`₹${stats.inventoryValue.toLocaleString("en-IN")}`}
          icon={IndianRupee}
          color="#16A34A"
        />
        <StatCard
          title="Total Sales"
          value={`₹${stats.totalSales.toLocaleString("en-IN")}`}
          icon={ShoppingBag}
          color="#8B5CF6"
        />
        <StatCard
          title="Low Stock Items"
          value={stats.lowStockCount}
          icon={AlertTriangle}
          color="#EF4444"
        />
      </div>
      <div className="content-card">
        <h3>Low Stock Products</h3>
        {data.lowStockProducts.length === 0 ? (
          <p>No low-stock products.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Available</th>
                <th>Minimum</th>
              </tr>
            </thead>
            <tbody>
              {data.lowStockProducts.map(product => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                  <td>{product.quantity}</td>
                  <td>{product.minStock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="content-card">
        <h3>Recent Sales</h3>
        {data.recentSales.map(sale => (
          <div className="activity-row" key={sale._id}>
            <span>{sale.productName}</span>
            <span>{sale.quantitySold} units</span>
            <strong>₹{sale.totalAmount}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Dashboard;