const express = require("express");
const router = express.Router();
const controller = require("../controllers/ordersController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.create);
router.get("/", auth, controller.list);
router.delete("/:id", auth, controller.remove);

module.exports = router;
