const pool = require("../db");

exports.list = async (req, res) => {
	const { restaurantId } = req.query;
	try {
		let q =
			"SELECT d.*, r.name as restaurant_name FROM dishes d JOIN restaurants r ON d.restaurant_id = r.id";
		const params = [];
		if (restaurantId) {
			q += " WHERE d.restaurant_id = ?";
			params.push(restaurantId);
		}
		const [rows] = await pool.query(q, params);
		res.json(rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.get = async (req, res) => {
	try {
		const [rows] = await pool.query(
			"SELECT d.*, r.name as restaurant_name FROM dishes d JOIN restaurants r ON d.restaurant_id = r.id WHERE d.id = ?",
			[req.params.id],
		);
		if (!rows.length)
			return res.status(404).json({ message: "Dish not found" });
		res.json(rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.create = async (req, res) => {
	const { restaurant_id, name, description, price, available } = req.body;
	if (!restaurant_id || !name || price == null)
		return res.status(400).json({ message: "Missing fields" });
	try {
		// check owner/admin
		const [restRows] = await pool.query(
			"SELECT * FROM restaurants WHERE id = ?",
			[restaurant_id],
		);
		if (!restRows.length)
			return res.status(400).json({ message: "Restaurant not found" });
		const rest = restRows[0];
		if (req.user.role !== "admin" && req.user.id !== rest.owner_id)
			return res.status(403).json({ message: "Forbidden" });

		const [result] = await pool.query(
			"INSERT INTO dishes (restaurant_id, name, description, price, available) VALUES (?, ?, ?, ?, ?)",
			[restaurant_id, name, description || "", price, available ? 1 : 0],
		);
		const [newRow] = await pool.query("SELECT * FROM dishes WHERE id = ?", [
			result.insertId,
		]);
		res.status(201).json(newRow[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.update = async (req, res) => {
	const { id } = req.params;
	const { name, description, price, available } = req.body;
	try {
		const [rows] = await pool.query(
			"SELECT d.*, r.owner_id FROM dishes d JOIN restaurants r ON d.restaurant_id = r.id WHERE d.id = ?",
			[id],
		);
		if (!rows.length) return res.status(404).json({ message: "Not found" });
		const dish = rows[0];
		if (req.user.role !== "admin" && req.user.id !== dish.owner_id)
			return res.status(403).json({ message: "Forbidden" });

		await pool.query(
			"UPDATE dishes SET name = ?, description = ?, price = ?, available = ? WHERE id = ?",
			[
				name || dish.name,
				description || dish.description,
				price == null ? dish.price : price,
				available == null ? dish.available : available ? 1 : 0,
				id,
			],
		);
		const [updated] = await pool.query("SELECT * FROM dishes WHERE id = ?", [
			id,
		]);
		res.json(updated[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.remove = async (req, res) => {
	const { id } = req.params;
	try {
		const [rows] = await pool.query(
			"SELECT d.*, r.owner_id FROM dishes d JOIN restaurants r ON d.restaurant_id = r.id WHERE d.id = ?",
			[id],
		);
		if (!rows.length) return res.status(404).json({ message: "Not found" });
		const dish = rows[0];
		if (req.user.role !== "admin" && req.user.id !== dish.owner_id)
			return res.status(403).json({ message: "Forbidden" });

		await pool.query("DELETE FROM dishes WHERE id = ?", [id]);
		res.json({ message: "Deleted" });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};
