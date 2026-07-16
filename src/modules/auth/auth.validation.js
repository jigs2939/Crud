const { z } = require("zod");

const registerSchema = z.object({
    name: z.string().trim().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm password must be at least 6 characters"),
    mobile: z.number().int().positive("Mobile number must be a positive integer")
}).superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Passwords don't match",
            path: ["confirmPassword"]
        });
    }
});

const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters")
});

const verifyOtpSchema = z.object({
    email: z.string().email("Invalid email address"),
    otp: z.union([z.string().min(1), z.number().int()]).transform((value) => String(value))
});

const resendOtpSchema = z.object({
    email: z.string().email("Invalid email address")
});

module.exports = {
    registerSchema,
    loginSchema,
    verifyOtpSchema,
    resendOtpSchema
};