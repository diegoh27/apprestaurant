require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { body, validationResult } = require("express-validator");

const authRoutes = require("./routes/auth");
const restaurantsRoutes = require("./routes/restaurants");
const dishesRoutes = require("./routes/dishes");
const ordersRoutes = require("./routes/orders");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true, message: "Restaurant API" }));

app.use("/api/auth", authRoutes);
app.use("/api/restaurants", restaurantsRoutes);
app.use("/api/dishes", dishesRoutes);
app.use("/api/orders", ordersRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
