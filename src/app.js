const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

const authRoutes = require("./modules/auth/auth.routes");
const productRoutes = require("./modules/product/product.routes");

app.use(cors({
    origin:true,
    Credentials:true
}));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

module.exports = app;