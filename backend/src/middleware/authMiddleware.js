import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { Admin } from "../models/Admin.js";
import { ApiError } from "../utils/ApiError.js";

export function extractToken(req) {
  const cookieToken = req.cookies?.gw_admin_token;
  if (typeof cookieToken === "string" && cookieToken.length > 0) {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token.length > 0) return token;
  }

  return null;
}

export async function requireAuth(req, _res, next) {
  try {
    const token = extractToken(req);
    if (!token) {
      throw new ApiError(401, "Authentication required");
    }

    let decoded;
    try {
      decoded = jwt.verify(token, env.jwtSecret);
    } catch {
      throw new ApiError(401, "Invalid or expired session token");
    }

    const admin = await Admin.findById(decoded.sub);
    if (!admin || !admin.isActive) {
      throw new ApiError(401, "Account not found or inactive");
    }

    req.admin = admin;
    next();
  } catch (err) {
    next(err);
  }
}

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.admin) {
      next(new ApiError(401, "Authentication required"));
      return;
    }
    if (!roles.includes(req.admin.role)) {
      next(new ApiError(403, "Insufficient permissions for this action"));
      return;
    }
    next();
  };
}
