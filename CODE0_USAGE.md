# Code0 AI Development Experience
## Activity 1: Project Architecture
Task:
Used Code0 to assist in planning the React and Express project structure.
AI Assistance:
stockwise/
├── client/                         # React frontend
│   └── src/
│       ├── app/                     # App setup, routing, providers, global config
│       ├── components/              # Reusable UI: buttons, tables, modals, form fields
│       │   ├── layout/              # Navbar, sidebar, page shell
│       │   └── common/              # Shared, feature-independent components
│       ├── features/                # UI grouped by business capability
│       │   ├── inventory/           # Product list, stock adjustments, inventory hooks
│       │   ├── sales/               # Sales screens and related UI
│       │   ├── suppliers/           # Supplier screens and related UI
│       │   └── reports/             # Reporting screens and related UI
│       ├── services/                # API client and shared HTTP configuration
│       ├── hooks/                   # Reusable hooks not specific to one feature
│       ├── utils/                   # Formatting, validation, and other helpers
│       ├── constants/               # Shared frontend constants
│       └── styles/                  # Global styles, theme, design tokens
│
├── server/                         # Express backend
│   └── src/
│       ├── config/                  # Database connection and environment config
│       ├── models/                  # Mongoose schemas and model definitions
│       ├── routes/                  # Express route definitions and URL mapping
│       ├── controllers/             # Request handling; calls services and sends responses
│       ├── services/                # Business rules and reusable application operations
│       ├── middleware/              # Authentication, authorization, validation, error handling
│       ├── validators/              # Request payload and query validation schemas
│       ├── utils/                   # Backend helpers, such as async wrappers
│       ├── app.js                   # Express app setup and middleware registration
│       └── server.js                # Starts the server and connects dependencies
│
├── tests/                          # Integration or end-to-end tests, if shared
├── .env.example                    # Documented environment variable names (no secrets)
└── package.json                    # Root scripts or workspace configuration
text

Folder responsibilities: In the frontend, features/ holds screens and feature-specific UI, while components/ contains reusable building blocks used across features. services/ centralizes API calls so components don’t manage raw HTTP details. In the backend, routes/ maps endpoints to controllers; controllers/ handles HTTP concerns; services/ contains business logic; and models/ defines MongoDB data structures. Keep middleware/ for cross-cutting request processing, such as auth and error handling.

For example, an inventory request can flow through routes → middleware → controller → service → model. Start with this structure and split files into subfolders as a feature grows rather than creating empty folders for every possible layer.

Independent Verification:
Are frontend and backend separated?
Are routes and controllers organized properly?
Are components reusable?
Is the architecture understandable?

Final outcome : i used a more convinient architecture suitable for the easy working.

## Activity 2: React Components
Task:
Used Code0 to assist in developing the product management interface.
AI Assistance:
Here’s a reusable ProductForm component. Pass a product to edit it; omit product to add a new one. The component owns the form state and validation, while onSave lets the parent decide how to store the result.

import { useEffect, useState } from "react";

const emptyValues = {
  name: "",
  sku: "",
  price: "",
  quantity: "",
  category: "",
};

function toFormValues(product) {
  return {
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    price: product?.price == null ? "" : String(product.price),
    quantity: product?.quantity == null ? "" : String(product.quantity),
    category: product?.category ?? "",
  };
}

function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Product name is required.";
  if (!values.sku.trim()) errors.sku = "SKU is required.";

  const price = Number(values.price);
  if (values.price === "" || !Number.isFinite(price) || price < 0) {
    errors.price = "Enter a valid price of 0 or more.";
  }

  const quantity = Number(values.quantity);
  if (
    values.quantity === "" ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    errors.quantity = "Enter a whole-number quantity of 0 or more.";
  }

  return errors;
}

export default function ProductForm({ product = null, onSave, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(product));
  const [errors, setErrors] = useState({});

  // Reset the form when switching between products or add/edit mode.
  useEffect(() => {
    setValues(toFormValues(product));
    setErrors({});
  }, [product]);

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      ...(product?.id != null ? { id: product.id } : {}),
      name: values.name.trim(),
      sku: values.sku.trim(),
      price: Number(values.price),
      quantity: Number(values.quantity),
      category: values.category.trim(),
    });
  }

  function fieldError(name) {
    return errors[name] ? (
      <p id={`${name}-error`} role="alert">{errors[name]}</p>
    ) : null;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{product ? "Edit product" : "Add product"}</h2>

      <label htmlFor="name">Product name</label>
      <input
        id="name"
        name="name"
        value={values.name}
        onChange={handleChange}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? "name-error" : undefined}
      />
      {fieldError("name")}

      <label htmlFor="sku">SKU</label>
      <input
        id="sku"
        name="sku"
        value={values.sku}
        onChange={handleChange}
        aria-invalid={Boolean(errors.sku)}
        aria-describedby={errors.sku ? "sku-error" : undefined}
      />
      {fieldError("sku")}

      <label htmlFor="price">Price</label>
      <input
        id="price"
        name="price"
        type="number"
        min="0"
        step="0.01"
        value={values.price}
        onChange={handleChange}
        aria-invalid={Boolean(errors.price)}
        aria-describedby={errors.price ? "price-error" : undefined}
      />
      {fieldError("price")}

      <label htmlFor="quantity">Quantity</label>
      <input
        id="quantity"
        name="quantity"
        type="number"
        min="0"
        step="1"
        value={values.quantity}
        onChange={handleChange}
        aria-invalid={Boolean(errors.quantity)}
        aria-describedby={errors.quantity ? "quantity-error" : undefined}
      />
      {fieldError("quantity")}

      <label htmlFor="category">Category</label>
      <input
        id="category"
        name="category"
        value={values.category}
        onChange={handleChange}
      />

      <button type="submit">
        {product ? "Save changes" : "Add product"}
      </button>
      {onCancel && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
jsx

Each input is controlled: its value comes from React state, and handleChange updates that state. On submit, validate checks the values and stores field-specific errors; the form shows those errors next to the relevant inputs. Valid values are converted to numbers before onSave is called, and the existing id is included when editing.

Example parent usage:

<ProductForm
  product={selectedProduct} // null when adding
  onSave={(product) => saveProduct(product)}
  onCancel={() => setSelectedProduct(null)}
/>
jsx

Keep API requests and product-list state in the parent or a feature-level hook; that lets the form stay reusable and focused on editing product details.

Independent Verification:
Does the form submit correctly?
Does edit mode populate existing values?
Are numeric inputs handled properly?
Final Outcome: i did use another approach for the coding part which was more efficient.
## Activity 3: REST APIs
Task:
Used Code0 to assist in developing product CRUD APIs.
AI Assistance:
Here’s a reusable ProductForm component. Pass a product to edit it; omit product to add a new one. The component owns the form state and validation, while onSave lets the parent decide how to store the result.

import { useEffect, useState } from "react";

const emptyValues = {
  name: "",
  sku: "",
  price: "",
  quantity: "",
  category: "",
};

function toFormValues(product) {
  return {
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    price: product?.price == null ? "" : String(product.price),
    quantity: product?.quantity == null ? "" : String(product.quantity),
    category: product?.category ?? "",
  };
}

function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Product name is required.";
  if (!values.sku.trim()) errors.sku = "SKU is required.";

  const price = Number(values.price);
  if (values.price === "" || !Number.isFinite(price) || price < 0) {
    errors.price = "Enter a valid price of 0 or more.";
  }

  const quantity = Number(values.quantity);
  if (
    values.quantity === "" ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    errors.quantity = "Enter a whole-number quantity of 0 or more.";
  }

  return errors;
}

export default function ProductForm({ product = null, onSave, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(product));
  const [errors, setErrors] = useState({});

  // Reset the form when switching between products or add/edit mode.
  useEffect(() => {
    setValues(toFormValues(product));
    setErrors({});
  }, [product]);

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      ...(product?.id != null ? { id: product.id } : {}),
      name: values.name.trim(),
      sku: values.sku.trim(),
      price: Number(values.price),
      quantity: Number(values.quantity),
      category: values.category.trim(),
    });
  }

  function fieldError(name) {
    return errors[name] ? (
      <p id={`${name}-error`} role="alert">{errors[name]}</p>
    ) : null;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{product ? "Edit product" : "Add product"}</h2>

      <label htmlFor="name">Product name</label>
      <input
        id="name"
        name="name"
        value={values.name}
        onChange={handleChange}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? "name-error" : undefined}
      />
      {fieldError("name")}

      <label htmlFor="sku">SKU</label>
      <input
        id="sku"
        name="sku"
        value={values.sku}
        onChange={handleChange}
        aria-invalid={Boolean(errors.sku)}
        aria-describedby={errors.sku ? "sku-error" : undefined}
      />
      {fieldError("sku")}

      <label htmlFor="price">Price</label>
      <input
        id="price"
        name="price"
        type="number"
        min="0"
        step="0.01"
        value={values.price}
        onChange={handleChange}
        aria-invalid={Boolean(errors.price)}
        aria-describedby={errors.price ? "price-error" : undefined}
      />
      {fieldError("price")}

      <label htmlFor="quantity">Quantity</label>
      <input
        id="quantity"
        name="quantity"
        type="number"
        min="0"
        step="1"
        value={values.quantity}
        onChange={handleChange}
        aria-invalid={Boolean(errors.quantity)}
        aria-describedby={errors.quantity ? "quantity-error" : undefined}
      />
      {fieldError("quantity")}

      <label htmlFor="category">Category</label>
      <input
        id="category"
        name="category"
        value={values.category}
        onChange={handleChange}
      />

      <button type="submit">
        {product ? "Save changes" : "Add product"}
      </button>
      {onCancel && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
jsx

Each input is controlled: its value comes from React state, and handleChange updates that state. On submit, validate checks the values and stores field-specific errors; the form shows those errors next to the relevant inputs. Valid values are converted to numbers before onSave is called, and the existing id is included when editing.

Example parent usage:

<ProductForm
  product={selectedProduct} // null when adding
  onSave={(product) => saveProduct(product)}
  onCancel={() => setSelectedProduct(null)}
/>
jsx

Keep API requests and product-list state in the parent or a feature-level hook; that lets the form stay reusable and focused on editing product details.

27s · 4.6k tokens · 1 tool
Help me implement REST APIs using Express
for product management.

Implement create, read, update and delete
operations using Mongoose.

Include input validation, duplicate SKU
handling, appropriate HTTP status codes
and error handling.
Thought for 1s

Ran Code0 agent skills read
feature-plan

Listed the repositories
Thought for 19s
Below is a drop-in CommonJS example for server/src. It uses no validation package: a middleware validates request bodies, Mongoose enforces schema constraints, and the error handler translates duplicate-key and database errors into API responses.

models/Product.js

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    // Normalize SKUs so "abc-1" and "ABC-1" cannot be stored separately.
    sku: { type: String, required: true, trim: true, uppercase: true },
    price: { type: Number, required: true, min: 0 },
    quantity: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Quantity must be a whole number.",
      },
    },
    category: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

productSchema.index({ sku: 1 }, { unique: true });

module.exports = mongoose.model("Product", productSchema);
js

middleware/validateProduct.js

Create requires name, sku, price, and quantity; update accepts one or more of those fields, plus optional category.

const allowedFields = new Set([
  "name",
  "sku",
  "price",
  "quantity",
  "category",
]);

function validateProduct({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        error: { code: "VALIDATION_ERROR", message: "Expected a JSON object." },
      });
    }

    const errors = {};

    for (const key of Object.keys(body)) {
      if (!allowedFields.has(key)) errors[key] = "Unknown field.";
    }

    if (partial && Object.keys(body).length === 0) {
      errors.body = "Provide at least one field to update.";
    }

    for (const field of ["name", "sku", "price", "quantity"]) {
      if (!partial && !(field in body)) errors[field] = "This field is required.";
    }

    if ("name" in body && (typeof body.name !== "string" || !body.name.trim())) {
      errors.name = "Name must be a non-empty string.";
    }

    if ("sku" in body && (typeof body.sku !== "string" || !body.sku.trim())) {
      errors.sku = "SKU must be a non-empty string.";
    }

    if (
      "price" in body &&
      (typeof body.price !== "number" ||
        !Number.isFinite(body.price) ||
        body.price < 0)
    ) {
      errors.price = "Price must be a non-negative number.";
    }

    if (
      "quantity" in body &&
      (typeof body.quantity !== "number" ||
        !Number.isInteger(body.quantity) ||
        body.quantity < 0)
    ) {
      errors.quantity = "Quantity must be a non-negative whole number.";
    }

    if ("category" in body && typeof body.category !== "string") {
      errors.category = "Category must be a string.";
    }

    if (Object.keys(errors).length) {
      return res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "Check the product fields and try again.",
          fields: errors,
        },
      });
    }

    next();
  };
}

module.exports = validateProduct;
js

middleware/asyncHandler.js

This forwards rejected async route handlers to the error middleware (including when using Express 4).

module.exports = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
js

controllers/productController.js

const Product = require("../models/Product");

async function createProduct(req, res) {
  const product = await Product.create(req.body);
  res.status(201).json({ data: product });
}

async function getProducts(req, res) {
  const products = await Product.find().sort({ createdAt: -1 });
  res.status(200).json({ data: products });
}

async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({
      error: { code: "PRODUCT_NOT_FOUND", message: "Product not found." },
    });
  }

  res.status(200).json({ data: product });
}

async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );

  if (!product) {
    return res.status(404).json({
      error: { code: "PRODUCT_NOT_FOUND", message: "Product not found." },
    });
  }

  res.status(200).json({ data: product });
}

async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({
      error: { code: "PRODUCT_NOT_FOUND", message: "Product not found." },
    });
  }

  res.status(204).end();
}

module.exports = {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};
js

routes/productRoutes.js

const express = require("express");
const mongoose = require("mongoose");
const asyncHandler = require("../middleware/asyncHandler");
const validateProduct = require("../middleware/validateProduct");
const products = require("../controllers/productController");

const router = express.Router();

function validateProductId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      error: { code: "INVALID_ID", message: "Product ID is invalid." },
    });
  }

  next();
}

router
  .route("/")
  .post(validateProduct(), asyncHandler(products.createProduct))
  .get(asyncHandler(products.getProducts));

router
  .route("/:id")
  .get(validateProductId, asyncHandler(products.getProduct))
  .patch(
    validateProduct({ partial: true }),
    validateProductId,
    asyncHandler(products.updateProduct)
  )
  .delete(validateProductId, asyncHandler(products.deleteProduct));

module.exports = router;
js

middleware/errorHandler.js and app.js

// middleware/errorHandler.js
module.exports = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  // Malformed JSON from express.json()
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      error: { code: "INVALID_JSON", message: "Request body is not valid JSON." },
    });
  }

  if (err.code === 11000) {
    const isSku = Boolean(err.keyPattern?.sku);
    return res.status(409).json({
      error: {
        code: isSku ? "SKU_EXISTS" : "DUPLICATE_VALUE",
        message: isSku
          ? "A product with this SKU already exists."
          : "A record with this value already exists.",
      },
    });
  }

  if (err.name === "ValidationError") {
    const fields = Object.fromEntries(
      Object.entries(err.errors).map(([field, issue]) => [field, issue.message])
    );

    return res.status(400).json({
      error: { code: "VALIDATION_ERROR", message: "Product validation failed.", fields },
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      error: { code: "INVALID_VALUE", message: "A supplied value is invalid." },
    });
  }

  console.error(err);
  return res.status(500).json({
    error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred." },
  });
};
js

// app.js
const express = require("express");
const productRoutes = require("./routes/productRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use("/api/products", productRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: "Endpoint not found." },
  });
});

app.use(errorHandler);

module.exports = app;
js

The endpoints are POST /api/products, GET /api/products, GET /api/products/:id, PATCH /api/products/:id, and DELETE /api/products/:id. They return 201 for creation, 200 for reads/updates, 204 for deletion, 400 for invalid input, 404 for missing products, 409 for duplicate SKUs, and 500 for unexpected failures.

The unique SKU index is what protects against duplicates even when simultaneous requests race. Ensure that index is created in your MongoDB deployment; Mongoose’s unique: true is an index declaration, not a validator.

Independent Verification:
Do all endpoints work in Postman?
Does duplicate SKU produce a useful error?
Are invalid product IDs handled?

Final Outcome: it was succesfully implemented.

