const express = require("express")
const router = express.Router()
const taskController = require("../controllers/TaskController")
router.post("/createTask",taskController.createTask)
router.get("/getAllTasks",taskController.getAllTasks)
router.get("/getTaskbyId/:taskId",taskController.getTaskbyId)

router.put("/updateTask/:taskId",taskController.updateTask)
router.delete("/deleteTask/:taskId",taskController.deleteTask)
module.exports = router