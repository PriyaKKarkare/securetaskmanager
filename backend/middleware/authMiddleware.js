const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
	const authHeader = req.header("Authorization");

	if (!authHeader) return res.status(401).json({ message: "No token" });

	try {
		const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1]
			: authHeader;

		const verified = jwt.verify(token, process.env.JWT_SECRET);
		req.user = verified;
		next();
		//     const verified = jwt.verify(token, process.env.JWT_SECRET);
		//     req.user = verified;
		//     next();
	} catch {
		res.status(400).json({ message: "Invalid Token" });
	}
};

const adminOnly = (req, res, next) => {
	if (req.user.role !== "admin") {
		return res.status(403).json({ message: "Access Denied" });
	}
	next();
};

module.exports = { auth, adminOnly };