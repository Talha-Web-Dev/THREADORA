
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import {
  findUserByEmail,
  createUser,
} from "../models/userModel.js";

import asyncHandler from "../utils/asyncHandler.js";

// Generate JWT token
const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured.");
  }

  return jwt.sign(
    {
      user_id: user.user_id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }
  );
};

// REGISTER CUSTOMER
export const registerUser = asyncHandler(async (req, res) => {
  const { full_name, email, password, phone } = req.body;

  if (!full_name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Name, email and password are required.",
    });
  }

  if (typeof full_name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      (phone !== undefined && phone !== null && typeof phone !== "string")) {
    return res.status(400).json({
      success: false,
      message: "Invalid input data.",
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address.",
    });
  }

  if (full_name.trim().length < 2 || full_name.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: "Name must contain between 2 and 100 characters.",
    });
  }

  if (password.length < 8 || password.length > 72) {
    return res.status(400).json({
      success: false,
      message: "Password must contain between 8 and 72 characters.",
    });
  }

  if (phone && phone.trim().length > 20) {
    return res.status(400).json({
      success: false,
      message: "Phone number is too long.",
    });
  }

  const existingUser = await findUserByEmail(normalizedEmail);

  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: "An account with this email already exists.",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await createUser({
    full_name: full_name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    phone: phone?.trim(),
  });

  const token = generateToken(user);

  res.status(201).json({
    success: true,
    message: "Registration successful.",
    token,
    user,
  });
});

// LOGIN USER
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  const user = await findUserByEmail(email.trim().toLowerCase());

  if (!user || !user.is_active) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password.",
    });
  }

  const isPasswordCorrect = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordCorrect) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password.",
    });
  }

  const token = generateToken(user);

  const safeUser = {
    user_id: user.user_id,
    full_name: user.full_name,
    email: user.email,
    phone: user.phone,
    role: user.role,
  };

  res.status(200).json({
    success: true,
    message: "Login successful.",
    token,
    user: safeUser,
  });
});

// GET LOGGED-IN USER
export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile retrieved successfully.",
    user: req.user,
  });
});
