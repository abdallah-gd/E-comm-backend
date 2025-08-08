const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");
router.post("/:id",userController.loginUser);
const { uploadSingleImage } = require("../middlewares/uploadMiddleware");


router.post("/", uploadSingleImage("avatar"), userController.createUser);
//-----------------------------------


router.get("/", authMiddleware, userController.getAllUsers);
router.get("/me", authMiddleware, userController.getME);
router.get("/:id",userController.getUserById);
router.patch("/:id",userController.updateUser);
router.delete("/:id",userController.deleteUser);
module.exports = router;