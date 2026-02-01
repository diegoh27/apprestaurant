const pool = require("../db");

// items expected: [{ dish_id, quantity }]
exports.create = async (req, res) => {
	const { restaurant_id, items } = req.body;
	if (!restaurant_id || !Array.isArray(items) || !items.length)
		return res.status(400).json({ message: "Missing fields" });
	try {
		// compute total
		const dishIds = items.map((i) => i.dish_id);
		const [dishRows] = await pool.query(
			"SELECT id, price, available FROM dishes WHERE id IN (" +
				dishIds.map(() => "?").join(",") +
				")",
			dishIds,
		);
		const dishMap = {};
		for (const d of dishRows) dishMap[d.id] = d;

		let total = 0;
		for (const it of items) {
			const d = dishMap[it.dish_id];
			if (!d)
				return res
					.status(400)
					.json({ message: `Dish ${it.dish_id} not found` });
			if (!d.available)
				return res
					.status(400)
					.json({ message: `Dish ${it.dish_id} not available` });
			total += Number(d.price) * Number(it.quantity || 1);
		}

		const items_json = JSON.stringify(items);
		const [result] = await pool.query(
			"INSERT INTO orders (user_id, restaurant_id, items_json, total, status) VALUES (?, ?, ?, ?, ?)",
			[req.user.id, restaurant_id, items_json, total, "pending"],
		);
		const [rows] = await pool.query("SELECT * FROM orders WHERE id = ?", [
			result.insertId,
		]);
		res.status(201).json(rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.list = async (req, res) => {
	const { userId, restaurantId } = req.query;
	try {
		let q =
			"SELECT o.*, u.name as user_name, r.name as restaurant_name FROM orders o JOIN users u ON o.user_id = u.id JOIN restaurants r ON o.restaurant_id = r.id";
		const params = [];
		const clauses = [];
		if (userId) {
			clauses.push("o.user_id = ?");
			params.push(userId);
		}
		if (restaurantId) {
			clauses.push("o.restaurant_id = ?");
			params.push(restaurantId);
		}
		if (clauses.length) q += " WHERE " + clauses.join(" AND ");
		const [rows] = await pool.query(q, params);
		res.json(rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};

exports.remove = async (req, res) => {
	const { id } = req.params;
	try {
		const [rows] = await pool.query("SELECT * FROM orders WHERE id = ?", [id]);
		if (!rows.length) return res.status(404).json({ message: "Not found" });
		const order = rows[0];
		if (req.user.role !== "admin" && req.user.id !== order.user_id)
			return res.status(403).json({ message: "Forbidden" });

		await pool.query("DELETE FROM orders WHERE id = ?", [id]);
		res.json({ message: "Deleted" });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Server error" });
	}
};
