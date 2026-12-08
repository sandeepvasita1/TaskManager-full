const express = require("express");
const router = express.Router();

const RegController = require("../controllers/RegController");

router.post("/", RegController.register);
router.get("/", RegController.getAllReg);


router.post("/verify/:id", RegController.verifyOTP);

module.exports = router;