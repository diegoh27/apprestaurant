require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");

(async () => {
	const connection = await mysql.createConnection({
		host: process.env.DB_HOST || "localhost",
		user: process.env.DB_USER || "root",
		password: process.env.DB_PASSWORD || "",
		multipleStatements: true,
	});

	try {
		// create database if not exists
		await connection.query(
			`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || "restaurant_db"}\``,
		);
		await connection.changeUser({
			database: process.env.DB_NAME || "restaurant_db",
		});

		// run tables.sql
		const sql = fs.readFileSync(
			path.join(__dirname, "sql", "tables.sql"),
			"utf8",
		);
		await connection.query(sql);

		// clear existing data
		await connection.query("DELETE FROM orders");
		await connection.query("DELETE FROM dishes");
		await connection.query("DELETE FROM restaurants");
		await connection.query("DELETE FROM users");

		// create sample users
		const adminPass = await bcrypt.hash("adminpass", 10);
		const userPass = await bcrypt.hash("userpass", 10);
		const [adminResult] = await connection.query(
			"INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
			["Admin User", "admin@example.com", adminPass, "admin"],
		);
		const [userResult] = await connection.query(
			"INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
			["Regular User", "user@example.com", userPass, "user"],
		);

		// restaurants
		const [r1] = await connection.query(
			"INSERT INTO restaurants (name, description, owner_id) VALUES (?, ?, ?)",
			["La Buena Mesa", "Comida casera y tradicional", adminResult.insertId],
		);
		const [r2] = await connection.query(
			"INSERT INTO restaurants (name, description, owner_id) VALUES (?, ?, ?)",
			["Sushi Express", "Sushi y rolls rápidos", userResult.insertId],
		);

		// dishes
		await connection.query(
			"INSERT INTO dishes (restaurant_id, name, description, price, available) VALUES (?, ?, ?, ?, ?)",
			[r1.insertId, "Pollo al horno", "Pollo marinado con especias", 8.5, 1],
		);
		await connection.query(
			"INSERT INTO dishes (restaurant_id, name, description, price, available) VALUES (?, ?, ?, ?, ?)",
			[r1.insertId, "Ensalada mixta", "Fresca con aderezo", 4.25, 1],
		);
		await connection.query(
			"INSERT INTO dishes (restaurant_id, name, description, price, available) VALUES (?, ?, ?, ?, ?)",
			[r2.insertId, "California Roll", "3 piezas", 6.0, 1],
		);
		await connection.query(
			"INSERT INTO dishes (restaurant_id, name, description, price, available) VALUES (?, ?, ?, ?, ?)",
			[r2.insertId, "Sashimi 5pz", "Surtido", 10.0, 1],
		);

		console.log(
			"Seed completed. Users: admin@example.com (admin/adminpass), user@example.com (user/userpass)",
		);
		process.exit(0);
	} catch (err) {
		console.error(err);
		process.exit(1);
	}
})();
