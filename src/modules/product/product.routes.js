const express = require("express");
const router = express.Router();

const productController = require("./product.controller");
const {
    validateCreateProduct,
    validateUpdateProduct
} = require("./product.middleware");

router.post("/", validateCreateProduct, productController.createProduct);
router.get("/", productController.listProducts);
router.put("/:id", validateUpdateProduct, productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

module.exports = router;
