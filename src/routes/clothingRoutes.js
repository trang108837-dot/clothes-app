const express = require("express")
const router = express.Router()

const clothingController = require("../controllers/clothingController")
const { verifyToken } = require("../helpers/jwtHelper")

router.get("/", verifyToken, clothingController.list)
router.get("/create", verifyToken, clothingController.showCreate)
router.post("/create", verifyToken, clothingController.create)

module.exports = router