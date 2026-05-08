const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Các route hiển thị giao diện (GET)
router.get("/login", authController.showLogin);
router.get("/register", authController.showRegister);
router.get("/logout", authController.logout); // Đảm bảo có dòng này để nút Đăng xuất chạy được

// Các route xử lý dữ liệu (POST)
router.post("/login", authController.login);
router.post("/register", authController.register);

module.exports = router;