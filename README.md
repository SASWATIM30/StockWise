StockWise – Smart Inventory Management System
1. Project Overview
StockWise is a full-stack inventory management web application developed using the MERN stack. It helps small retail businesses manage products, monitor inventory levels, record sales, track incoming stock and identify products requiring restocking.
The application aims to reduce manual inventory management and improve stock visibility through a centralized dashboard.
2. Problem Statement
Small retail businesses often depend on manual records or spreadsheets to manage inventory. This can result in inaccurate stock information, difficulty tracking sales, delayed restocking and poor visibility into product availability.
StockWise addresses these challenges by providing a centralized system for product management, inventory tracking, sales recording and low-stock monitoring.
3. Key Features
- Dashboard with inventory statistics.
- Product creation, viewing, editing and deletion.
- Product search and category filtering.
- Stock-in management.
- Sales recording with automatic stock deduction.
- Low-stock alerts.
- Inventory transaction history.
- Input validation and error handling.
- Persistent MongoDB storage.
4. Technologies Used
Frontend:
- React.js
- Vite
- Axios
- React Router
- Recharts
- Lucide React
- CSS
Backend:
- Node.js
- Express.js
- Mongoose
- REST APIs
Database:
- MongoDB Atlas
Development Tools:
- Visual Studio Code
- Code0
- Postman
- Git and GitHub
5. Application Architecture
React frontend communicates with the Express backend through REST APIs. The backend processes requests and uses Mongoose to interact with MongoDB.
The database stores product records, sales and stock transactions.
6. Project Structure
- client/ – React frontend
- server/ – Node.js and Express backend
- server/models/ – MongoDB schemas
- server/controllers/ – Business logic
- server/routes/ – API endpoints
- server/config/ – Database configuration
7. Installation and Setup
Prerequisites:
- Node.js and npm
- MongoDB Atlas account
- Git
Clone the repository
git clone https://github.com/YOUR_USERNAME/StockWise.git

cd StockWise
Backend setup:
cd server
npm install
Create a ".env" file and configure:
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
Start the backend:
npm run dev
Frontend setup:
Open another terminal:
cd client
npm install
npm run dev
Open the local Vite URL in your browser.
8. API Endpoints
Method| Endpoint| Description
GET| /api/products| Retrieve products
POST| /api/products| Add product
PUT| /api/products/:id| Update product
DELETE| /api/products/:id| Delete product
GET| /api/sales| Retrieve sales
POST| /api/sales| Record sale
GET| /api/stock| Retrieve transactions
POST| /api/stock| Add stock
GET| /api/dashboard| Retrieve dashboard data
9. Testing
Major application workflows were tested, including product management, sales recording, stock updates, duplicate SKU handling, insufficient stock validation and database persistence.
Postman was used to test backend API responses.
10. AI Development Experience – Code0
Code0 was used as an AI-assisted development tool during application development.
The development activities included:
1. Project architecture and folder structure.
2. React component development.
3. Express REST API implementation.
4. MongoDB schema and database integration.
5. Debugging and code refactoring.
AI-generated suggestions were reviewed and independently tested before integration.
Refer to "CODE0_USAGE.md" for the detailed development activity log.
11. Screenshots
Application screenshots are available in the "screenshots/" directory.
12. Known Limitations:
- Designed initially for a single shop administrator.
- No multi-user authentication in the initial version.
- No payment gateway integration.
- No barcode scanning.
- No automated supplier integration.
13. Future Enhancements
- User authentication and role management.
- Supplier management.
- Invoice generation.
- Barcode scanning.
- Advanced sales analytics.
- Exportable inventory reports.
14. Author
Developed as a MERN Stack Full-Stack Development technical assignment.
GitHub Repository:
=======
# StockWise
A MERN-based smart inventory management system for small retail businesses.
>>>>>>> 9a6755dc8cd952925d12c4e1c952725b9e6e4194
