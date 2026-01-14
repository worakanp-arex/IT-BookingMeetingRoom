const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {
  const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
  if (!token) {
    if (req.accepts("html")) return res.redirect("/auth/login");
    return res
      .status(401)
      .json({ message: "Access denied: No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
    req.user = decoded;
    next();
  } catch (err) {
    if (req.accepts("html")) return res.redirect("/auth/login");
    return res.status(401).json({ message: "Invalid token" });
  }
};

exports.verifyAdmin = (req, res, next) => {
  exports.verifyToken(req, res, () => {
    if (req.user.role !== "admin") {
      if (req.accepts("html")) return res.redirect("/auth/login");
      return res.status(403).json({ message: "Access denied: Admins only" });
    }
    next();
  });
};
