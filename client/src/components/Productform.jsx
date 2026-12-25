import { useState } from "react";
const initialForm = {
  name: "",
  sku: "",
  category: "",
  purchasePrice: "",
  sellingPrice: "",
  quantity: "",
  minStock: 5,
  description: ""
};
const ProductForm = ({ onSubmit, onClose, product }) => {
  const [form, setForm] = useState(
    product
      ? { ...product }
      : initialForm
  );
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const numericFields = [
      "purchasePrice",
      "sellingPrice",
      "quantity",
      "minStock"
    ];
    const payload = { ...form };
    numericFields.forEach(field => {
      payload[field] = Number(payload[field]);
    });
    onSubmit(payload);
  };
  return (
    <div className="modal-overlay">
      <form className="product-form" onSubmit={handleSubmit}>
        <h2>{product ? "Edit Product" : "Add New Product"}</h2>
        <label>Product Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <label>SKU</label>
        <input
          name="sku"
          value={form.sku}
          onChange={handleChange}
          required
        />
        <label>Category</label>
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        />
        <label>Purchase Price</label>
        <input
          type="number"
          name="purchasePrice"
          min="0"
          step="0.01"
          value={form.purchasePrice}
          onChange={handleChange}
          required
        />
        <label>Selling Price</label>
        <input
          type="number"
          name="sellingPrice"
          min="0"
          step="0.01"
          value={form.sellingPrice}
          onChange={handleChange}
          required
        />
        <label>Available Quantity</label>
        <input
          type="number"
          name="quantity"
          min="0"
          step="1"
          value={form.quantity}
          onChange={handleChange}
          required
        />
        <label>Minimum Stock</label>
        <input
          type="number"
          name="minStock"
          min="0"
          step="1"
          value={form.minStock}
          onChange={handleChange}
          required
        />
        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />
        <div className="form-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit">
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
};
export default ProductForm;