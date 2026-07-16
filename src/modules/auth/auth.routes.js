const express = require("express");
const router = express.Router();

const authController = require("./auth.controller");
const {
    validateRegister,
    validateLogin,
    validateVerifyOtp,
    validateResendOtp
} = require("./auth.middleware");

router.post("/register", validateRegister, authController.register);
router.post("/login", validateLogin, authController.login);
router.post("/verify-otp", validateVerifyOtp, authController.verifyOtp);
router.post("/resend-otp", validateResendOtp, authController.resendOtp);

module.exports = router;