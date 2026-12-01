const mongoose = require("mongoose")
let taskSchema = mongoose.Schema({
    title:String,
    description:String, 
    status:String})
taskModel = mongoose.model('task',taskSchema)
module.exports = taskModel