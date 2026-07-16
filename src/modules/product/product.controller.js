const mongoose = require("mongoose");
const Product = require("./product.model");
const { sendResponse } = require("../../utills/response");

const createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);

        return sendResponse(res, 201, true, "Product created successfully", product);
    } catch (error) {
        next(error);
    }
};

const listProducts = async (req, res, next) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        return sendResponse(res, 200, true, "Products fetched successfully", products);
    } catch (error) {
        next(error);
    }
};

const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return sendResponse(res, 400, false, "Invalid product id");
        }

        const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
        if (!product) {
            return sendResponse(res, 404, false, "Product not found");
        }

        return sendResponse(res, 200, true, "Product updated successfully", product);
    } catch (error) {
        next(error);
    }
};

const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return sendResponse(res, 400, false, "Invalid product id");
        }

        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return sendResponse(res, 404, false, "Product not found");
        }

        return sendResponse(res, 200, true, "Product deleted successfully", product);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProduct,
    listProducts,
    updateProduct,
    deleteProduct
};
