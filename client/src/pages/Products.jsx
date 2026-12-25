import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";

import api from "../services/api";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data.products);
      setError("");
    } catch (err) {
      setError("Unable to fetch products.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      if (editingProduct) {
        await api.put(
          `/products/${editingProduct._id}`,
          formData
        );
      } else {
        await api.post("/products", formData);
      }

      setShowForm(false);
      setEditingProduct(null);
      await fetchProducts();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save product."
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await api.delete(`/products/${id}`);
      await fetchProducts();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete product."
      );
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const filteredProducts = products.filter(product =>
    `${product.name} ${product.sku} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Products</h1>
          <p>Manage your inventory products.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setEditingProduct(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="search-box">
        <Search size={18} />

        <input
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      <ProductTable
        products={filteredProducts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default Products;