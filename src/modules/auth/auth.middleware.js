const { sendResponse } = require("../../utills/response");
const { registerSchema, loginSchema, verifyOtpSchema, resendOtpSchema } = require("./auth.validation");

const validateRequest = (schema) => (req, res, next) => {
    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
        const message = parsed.error.issues[0]?.message || "Invalid request data";
        return sendResponse(res, 400, false, message);
    }

    req.body = parsed.data;
    next();
};

const validateRegister = validateRequest(registerSchema);
const validateLogin = validateRequest(loginSchema);
const validateVerifyOtp = validateRequest(verifyOtpSchema);
const validateResendOtp = validateRequest(resendOtpSchema);

module.exports = {
    validateRegister,
    validateLogin,
    validateVerifyOtp,
    validateResendOtp
};
