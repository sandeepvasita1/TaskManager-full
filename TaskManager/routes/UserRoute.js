// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");
// const userController = require("../controllers/UserController");
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "./uploads/");
//   },

//   filename: function (req, file, cb) {
//     const uniqueName = Date.now() + path.extname(file.originalname);

//     cb(null, uniqueName);
//   },
// });

// const upload = multer({
//   storage: storage,
// });
// router.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "adduser.html"));
//   // res.send('User route is working');
// });

// router.get("/allusers", async (req, res) => {
//   try {
//     const users = await userController.getAllUsers(req, res);
//     res.status(200).json({ status: true, msg: "User list", data: users });
//   } catch (err) {
//     res.status(500).json({ status: false, msg: err.message });
//   }
// });
// // .post('/upload', upload.single('myfile'), async (req, res) => {
// router.post(
//   "/",
//   upload.fields([
//     { name: "myfile", maxCount: 1 },
//     { name: "mydoc", maxCount: 1 },
//   ]),
//   async (req, res) => {
//     // Handle user registration logic here
//     userController.registerUser(req, res);
//     // res.send('User registration endpoint');
//   },
// );
// module.exports = router;

const express = require('express')
const router = express.Router()

const UserController = require('../controllers/UserController')

router.post('/registrasion', UserController.registerUser)

module.exports = router
