const pool = require("../db");

exports.list = async (req, res) => {
	try {
		const [rows] = await pool.query(
			"SELECT r.*, u.name as owner_name FROM restaurants r LEFT JOIN users u ON r.owner_id = u.id",
		);
		res.json(rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.get = async (req, res) => {
	try {
		const [rows] = await pool.query(
			"SELECT r.*, u.name as owner_name FROM restaurants r LEFT JOIN users u ON r.owner_id = u.id WHERE r.id = ?",
			[req.params.id],
		);
		if (!rows.length)
			return res.status(404).json({ message: "Restaurant not found" });
		res.json(rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.create = async (req, res) => {
	const { name, description } = req.body;
	if (!name) return res.status(400).json({ message: "Name is required" });
	try {
		const owner_id = req.user.id;
		const [result] = await pool.query(
			"INSERT INTO restaurants (name, description, owner_id) VALUES (?, ?, ?)",
			[name, description || "", owner_id],
		);
		const [rows] = await pool.query("SELECT * FROM restaurants WHERE id = ?", [
			result.insertId,
		]);
		res.status(201).json(rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

// Update: only owner or admin
exports.update = async (req, res) => {
	const { id } = req.params;
	const { name, description } = req.body;
	try {
		const [rows] = await pool.query("SELECT * FROM restaurants WHERE id = ?", [
			id,
		]);
		if (!rows.length) return res.status(404).json({ message: "Not found" });
		const rest = rows[0];
		if (req.user.role !== "admin" && req.user.id !== rest.owner_id)
			return res.status(403).json({ message: "Forbidden" });

		await pool.query(
			"UPDATE restaurants SET name = ?, description = ? WHERE id = ?",
			[name || rest.name, description || rest.description, id],
		);
		const [updated] = await pool.query(
			"SELECT * FROM restaurants WHERE id = ?",
			[id],
		);
		res.json(updated[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.remove = async (req, res) => {
	const { id } = req.params;
	try {
		const [rows] = await pool.query("SELECT * FROM restaurants WHERE id = ?", [
			id,
		]);
		if (!rows.length) return res.status(404).json({ message: "Not found" });
		const rest = rows[0];
		if (req.user.role !== "admin" && req.user.id !== rest.owner_id)
			return res.status(403).json({ message: "Forbidden" });

		await pool.query("DELETE FROM restaurants WHERE id = ?", [id]);
		res.json({ message: "Deleted" });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};
