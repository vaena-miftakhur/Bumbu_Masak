import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// import routes
import cashiersRoutes from "./routes/cashiersRoutes.js";
import customersRoutes from "./routes/customersRoutes.js";
import gendersRoutes from "./routes/gendersRoutes.js";
import ordersRoutes from "./routes/ordersRoutes.js";
import orderDetailsRoutes from "./routes/order_detailsRoutes.js";
import paymentMethodsRoutes from "./routes/payment_methodsRoutes.js";
import productCategoriesRoutes from "./routes/product_categoriesRoutes.js";
import productsRoutes from "./routes/productsRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();

const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/cashiers", cashiersRoutes);
app.use("/customers", customersRoutes);
app.use("/genders", gendersRoutes);
app.use("/orders", ordersRoutes);
app.use("/order_details", orderDetailsRoutes);
app.use("/payment_methods", paymentMethodsRoutes);
app.use("/product_categories", productCategoriesRoutes);
app.use("/products", productsRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes); // semua SOAL 1–10


// test server
app.get("/", (req, res) => {
  res.send("API berjalan dengan baik 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
