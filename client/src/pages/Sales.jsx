import { useEffect, useState } from "react";
import api from "../services/api";

const Sales = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [productId, setProductId] = useState("");
  const [quantitySold, setQuantitySold] = useState(1);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      const [productResponse, salesResponse] = await Promise.all([
        api.get("/products"),
        api.get("/sales")
      ]);

      setProducts(productResponse.data.products);
      setSales(salesResponse.data.sales);
    } catch (err) {
      setError("Unable to load sales data.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const selectedProduct = products.find(
    product => product._id === productId
  );

  const total = selectedProduct
    ? selectedProduct.sellingPrice * Number(quantitySold)
    : 0;

  const handleSale = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      await api.post("/sales", {
        productId,
        quantitySold: Number(quantitySold)
      });

      setMessage("Sale recorded successfully!");
      setQuantitySold(1);

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Sale failed."
      );
    }
  };

  return (
    <div className="page">
      <h1>Sales Management</h1>
      <p>Record and monitor product sales.</p>

      <form className="content-card sale-form" onSubmit={handleSale}>
        <h3>Record New Sale</h3>

        <label>Select Product</label>

        <select
          value={productId}
          onChange={e => setProductId(e.target.value)}
          required
        >
          <option value="">Choose a product</option>

          {products.map(product => (
            <option key={product._id} value={product._id}>
              {product.name} (Available: {product.quantity})
            </option>
          ))}
        </select>

        <label>Quantity Sold</label>

        <input
          type="number"
          min="1"
          step="1"
          value={quantitySold}
          onChange={e => setQuantitySold(e.target.value)}
          required
        />

        <h3>Total: ₹{total.toFixed(2)}</h3>

        <button
          className="primary-button"
          type="submit"
          disabled={
            !selectedProduct ||
            Number(quantitySold) < 1 ||
            Number(quantitySold) > (selectedProduct?.quantity || 0)
          }
        >
          Record Sale
        </button>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}
      </form>

      <div className="content-card">
        <h3>Recent Sales</h3>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Unit Price</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {sales.map(sale => (
              <tr key={sale._id}>
                <td>{sale.productName}</td>
                <td>{sale.quantitySold}</td>
                <td>₹{sale.sellingPrice}</td>
                <td>₹{sale.totalAmount}</td>
                <td>
                  {new Date(sale.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Sales;