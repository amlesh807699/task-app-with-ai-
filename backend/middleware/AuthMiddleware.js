const jwt = require("jsonwebtoken");
const express = require("express");

const VerifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check if Authorization header exists and starts with Bearer
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify token
    const decoded = jwt.verify(token, "code"); // secret key = "code"

    // Attach user info to request
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next(); // Proceed to next middleware or route
  } catch (error) {
    return res.status(401).json({ msg: "Token is not valid" });
  }
};

module.exports = VerifyToken;
