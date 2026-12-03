import { z } from "zod";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signToken, setAuthCookie, clearAuthCookie } from "../utils/token.js";

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(72)
});

export const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Please enter a valid email and password." });
  }

  const email = parsed.data.email.toLowerCase();
  const user = await User.findOne({ email }).select("+password");
  const valid = user && await user.comparePassword(parsed.data.password);

  if (!valid) return res.status(401).json({ message: "Incorrect email or password." });

  setAuthCookie(res, signToken(user._id.toString()));
  res.json({ message: "Login successful.", user: user.toSafeObject() });
});

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  res.json({ message: "Logged out successfully." });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: req.user.toSafeObject() });
});
