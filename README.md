# Mini E-Commerce REST API

## Setup
1. Open this folder in WebStorm.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. In `.env`, enter your MySQL password and exact schema name. Use `SHOW DATABASES;` in Workbench to confirm spelling.
5. If the existing tables already have the required columns, do not run the SQL file. Otherwise back up your database, inspect `database.sql`, and run it; it contains no DROP statements.
6. Run `npm start`. Open `http://localhost:3000/health`.

## Routes
Users: GET/POST `/api/users`, GET/PUT/DELETE `/api/users/:id`.
Categories: GET/POST `/api/categories`, GET/PUT/DELETE `/api/categories/:id`.
Products: GET/POST `/api/products`, GET/PUT/DELETE `/api/products/:id`.
Product search: `/api/products?search=laptop`. Category filter: `/api/products?category_id=1`.

POST user: `{"name":"Dara","email":"dara@example.com"}`
POST category: `{"name":"Electronics","description":"Electronic items"}`
POST product: `{"name":"Laptop","description":"Study laptop","price":799.99,"stock":10,"image":"laptop.jpg","category_id":1}`

Import `postman_collection.json` into Postman. Create a category before creating a product, and use the category ID returned by the API.

Expected database columns follow the assignment: users(name,email), categories(name,description), products(name,description,price,stock,image,category_id). If your current table columns differ, the queries must be adjusted to match them.
