const { sendResponse } = require("../../utills/response");
const { productSchema, updateProductSchema } = require("./product.validation");

const validateRequest = (schema) => (req, res, next) => {
    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
        const message = parsed.error.issues[0]?.message || "Invalid request data";
        return sendResponse(res, 400, false, message);
    }

    req.body = parsed.data;
    next();
};

const validateCreateProduct = validateRequest(productSchema);
const validateUpdateProduct = validateRequest(updateProductSchema);

module.exports = {
    validateCreateProduct,
    validateUpdateProduct
};
