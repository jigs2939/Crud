
const jwt = require("jsonwebtoken");
const User = require("./auth.model");
const bcrypt = require("bcryptjs");
const { sendResponse } = require("../../utills/response");
const JWT_SECRET = process.env.JWT_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

const createOtpPayload = () => {
    const otp = generateOtp();
    return { otp };
};

const register = async (req, res, next) => {
    try {
        const { name, email, password, mobile } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return sendResponse(res, 400, false, "User Already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const { otp } = createOtpPayload();

        const userData = {
            name,
            email,
            password: hashedPassword,
            mobile,
            otp,
            otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000),
            isVerified: false
        };

        const user = await User.create(userData);

        return sendResponse(res, 201, true, "User registered successfully. Please verify OTP.", {
            userId: user._id,
            otp: otp
        });
    } catch (error) {
        next(error);
    }
};

const signTokens = (user) => ({
    accessToken: jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "15m" }),
    refreshToken: jwt.sign({ id: user._id, type: "refresh" }, REFRESH_SECRET, { expiresIn: "7d" })
});

const login = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email }).select("+password");
        if (!user) {
            return sendResponse(res, 404, false, "User not found");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return sendResponse(res, 401, false, "Invalid password");
        }

        const { accessToken, refreshToken } = signTokens(user);

        return sendResponse(res, 200, true, "Login successful", { accessToken, refreshToken, user });
    } catch (error) {
        next(error);
    }
};

const verifyOtp = async (req, res, next) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return sendResponse(res, 400, false, "Email and OTP are required");
        }

        const user = await User.findOne({ email });
        if (!user) {
            return sendResponse(res, 404, false, "User not found");
        }

        if (user.isVerified) {
            return sendResponse(res, 400, false, "User already verified");
        }

        if (!user.otp || !user.otpExpiresAt) {
            return sendResponse(res, 400, false, "OTP not generated");
        }

        if (new Date() > user.otpExpiresAt) {
            return sendResponse(res, 400, false, "OTP expired");
        }

        const isOtpValid = otp.toString() === user.otp;
        if (!isOtpValid) {
            return sendResponse(res, 400, false, "Invalid OTP");
        }

        user.isVerified = true;
        user.otp = null;
        user.otpExpiresAt = null;
        await user.save();

        return sendResponse(res, 200, true, "OTP verified successfully", { user });
    } catch (error) {
        next(error);
    }
};

const resendOtp = async (req, res, next) => {
    try {
        const { email } = req.body;

        if (!email) {
            return sendResponse(res, 400, false, "Email is required");
        }

        const user = await User.findOne({ email });
        if (!user) {
            return sendResponse(res, 404, false, "User not found");
        }

        if (user.isVerified) {
            return sendResponse(res, 400, false, "User already verified");
        }

        const { otp } = createOtpPayload();
        user.otp = otp;
        user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
        await user.save();

        return sendResponse(res, 200, true, "OTP resent successfully", {
            userId: user._id,
            otp: process.env.NODE_ENV === "production" ? undefined : otp
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
    verifyOtp,
    resendOtp
};