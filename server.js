import express from "express";
import open from "open";
import productRoutes from "./routes/products.js";
import exceptionRoutes from "./routes/exception.js";

const app = express();
app.use(express.json());

// Use product routes
app.use("/products", productRoutes);
app.use("/exception", exceptionRoutes);
app.listen(3000, () => {
  console.log("Server running on port 3000");

  open("http://localhost:3000/products", {
    app: { name: "chrome" }
  });
});
