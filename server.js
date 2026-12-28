require("dotenv").config();
const express = require("express");
const pool = require("./config/database");
const logger = require("./middleware/logger.middleware");
const { notFound, errorHandler } = require("./middleware/error.middleware");
const userRoutes = require("./routes/user.routes");
const categoryRoutes = require("./routes/category.routes");
const productRoutes = require("./routes/product.routes");
const app = express();
app.use(express.json());
app.use(logger);
app.get("/", (req,res) => res.json({message:"Mini E-Commerce REST API", endpoints:["/api/users","/api/categories","/api/products"]}));
app.get("/health", async (req,res,next) => {
  try { await pool.query("SELECT 1"); res.json({status:"ok",database:"connected"}); }
  catch (e) { next(e); }
});
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 3000;
(async () => {
  try {
    await pool.query("SELECT 1");
    console.log("MySQL Connected Successfully!");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (e) {
    console.error("MySQL Connection Failed:", e.message);
    process.exit(1);
  }
})();
