const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/",productController.addProduct);
router.get("/",productController.readAllProducts);
router.get("/me", authMiddleware, productController.readUserProducts);
router.get("/:id",productController.getProductById);
router.patch("/:id",productController.updateProductDetails);
router.delete("/:id",productController.deleteProduct);
module.exports = router;