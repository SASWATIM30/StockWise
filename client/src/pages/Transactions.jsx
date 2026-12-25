import { useEffect, useState } from "react";
import api from "../services/api";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      const [transactionResponse, productResponse] =
        await Promise.all([
          api.get("/stock"),
          api.get("/products")
        ]);

      setTransactions(transactionResponse.data.transactions);
      setProducts(productResponse.data.products);
    } catch (err) {
      setError("Unable to load stock transactions.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStockIn = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      await api.post("/stock", {
        productId,
        quantity: Number(quantity)
      });

      setMessage("Stock added successfully.");
      setQuantity(1);

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to add stock."
      );
    }
  };

  return (
    <div className="page">
      <h1>Stock Transactions</h1>
      <p>Monitor stock movements and incoming products.</p>

      <form className="content-card sale-form" onSubmit={handleStockIn}>
        <h3>Add Incoming Stock</h3>

        <label>Product</label>

        <select
          value={productId}
          onChange={e => setProductId(e.target.value)}
          required
        >
          <option value="">Choose product</option>

          {products.map(product => (
            <option key={product._id} value={product._id}>
              {product.name} ({product.quantity} available)
            </option>
          ))}
        </select>

        <label>Quantity to Add</label>

        <input
          type="number"
          min="1"
          step="1"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          required
        />

        <button className="primary-button" type="submit">
          Add Stock
        </button>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}
      </form>

      <div className="content-card">
        <h3>Transaction History</h3>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Previous Stock</th>
              <th>Updated Stock</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map(transaction => (
              <tr key={transaction._id}>
                <td>{transaction.productId?.name || "Unknown"}</td>
                <td>{transaction.type}</td>
                <td>{transaction.quantity}</td>
                <td>{transaction.previousStock}</td>
                <td>{transaction.updatedStock}</td>
                <td>
                  {new Date(transaction.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;