import { Pencil, Trash2 } from "lucide-react";
const ProductTable = ({ products, onEdit, onDelete }) => {
  return (
    <div className="content-card table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Purchase Price</th>
            <th>Selling Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => {
            const lowStock =
              product.quantity <= product.minStock;
            return (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>{product.sku}</td>
                <td>{product.category}</td>
                <td>₹{product.purchasePrice}</td>
                <td>₹{product.sellingPrice}</td>
                <td>{product.quantity}</td>
                <td>
                  <span className={lowStock ? "status-low" : "status-good"}>
                    {lowStock ? "Low Stock" : "In Stock"}
                  </span>
                </td>
                <td>
                  <button
                    className="icon-button"
                    onClick={() => onEdit(product)}
                    aria-label={`Edit ${product.name}`}
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    className="icon-button danger"
                    onClick={() => onDelete(product._id)}
                    aria-label={`Delete ${product.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </td>
              </tr>
            );
          })}
          {products.length === 0 && (
            <tr>
              <td colSpan="8">No products found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ProductTable;