const pool = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.register = async (req, res) => {
	const { name, email, password } = req.body;
	if (!name || !email || !password)
		return res.status(400).json({ message: "Missing fields" });

	try {
		const [existing] = await pool.query(
			"SELECT id FROM users WHERE email = ?",
			[email],
		);
		if (existing.length)
			return res.status(400).json({ message: "Email already used" });

		const hash = await bcrypt.hash(password, 10);
		const [result] = await pool.query(
			"INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
			[name, email, hash, "user"],
		);

		const user = { id: result.insertId, name, email, role: "user" };
		const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "7d" });

		res.json({ token, user });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.login = async (req, res) => {
	const { email, password } = req.body;
	if (!email || !password)
		return res.status(400).json({ message: "Missing fields" });

	try {
		const [rows] = await pool.query(
			"SELECT id, name, email, password_hash, role FROM users WHERE email = ?",
			[email],
		);
		const user = rows[0];
		if (!user) return res.status(400).json({ message: "Invalid credentials" });

		const match = await bcrypt.compare(password, user.password_hash);
		if (!match) return res.status(400).json({ message: "Invalid credentials" });

		const payload = {
			id: user.id,
			name: user.name,
			email: user.email,
			role: user.role,
		};
		const token = jwt.sign(payload, process.env.JWT_SECRET, {
			expiresIn: "7d",
		});
		res.json({ token, user: payload });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.me = async (req, res) => {
	try {
		const [rows] = await pool.query(
			"SELECT id, name, email, role, created_at FROM users WHERE id = ?",
			[req.user.id],
		);
		if (!rows.length)
			return res.status(404).json({ message: "User not found" });
		res.json(rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};
