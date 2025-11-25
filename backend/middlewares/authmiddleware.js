

import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/usermodel.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export const protect = async (req, res, next) => {
  let token = null;

  // Support Authorization header "Bearer <token>" or cookies
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, token missing" });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Fetch user from DB (for latest info)
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

   
    req.user = {
      id: user._id.toString(),
      _id: user._id.toString(), // ✅ Add this line
      name: user.name,
      email: user.email,
      role: user.role,
    };


    next();
  } catch (err) {
    console.error("Token verification failed:", err.message);
    return res.status(401).json({ message: "Not authorized, token invalid" });
  }
};

export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    // // ✅ Debug logs to trace role mismatch issues
    // console.log("🛡️  User trying to access:", req.user.role);
    // console.log("✅ Allowed roles for this route:", allowedRoles);

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden: insufficient role" });
    }

    next();
  };
};
