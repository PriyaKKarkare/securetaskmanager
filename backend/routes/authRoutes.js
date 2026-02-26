const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();
const { auth, adminOnly } = require("../middleware/authMiddleware");

//GET ADMIN-DATA
router.get("/admin-data", auth, adminOnly, (req, res) => {
	res.json({ message: "Welcome Admin" });
});


// REGISTER
router.post("/register", async (req, res) => {
	const { name, email, password, role } = req.body;

	const hashedPassword = await bcrypt.hash(password, 10);

	const user = new User({
		name,
		email,
		password: hashedPassword,
		role
	});

	await user.save();
	res.json({ message: "User Registered" });
});

// LOGIN
router.post("/login", async (req, res) => {
	try {
		const { email, password } = req.body;

		const user = await User.findOne({ email });
		if (!user) return res.status(400).json({ message: "User not found" });

		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) return res.status(400).json({ message: "Invalid Email or Password" });

		const token = jwt.sign(
			{ id: user._id, role: user.role },
			process.env.JWT_SECRET,
			{ expiresIn: "1d" }
		);

		res.json({ token });
	}
	catch (err) {
		console.log("LOGIN ERROR 💥", err);
		res.status(500).json({ message: err.message });
	}
});

module.exports = router;