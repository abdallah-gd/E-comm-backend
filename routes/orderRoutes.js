const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/",orderController.creatOrder);
router.get("/me", authMiddleware, orderController.getMyOrders);
module.exports = router;