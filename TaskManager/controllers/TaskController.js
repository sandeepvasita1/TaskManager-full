const TaskModel = require("../models/Taskmodel")
module.exports.createTask = async (req,res)=>{
    try{
        let data = req.body 
        console.log(data)
        if(!data.title){
            return res.status(400).send({status:false,msg:"title is required"})
        }
        // TaskModel.create(data)
        let task = new TaskModel(data)
        task.save()        
        return res.status(201).send({status:true,msg:"task created successfully",data:await TaskModel.find()})
    }
    catch(err){
        return res.status(500).send({status:false,msg:err.message})
    }
}
module.exports.getAllTasks = async (req,res)=>{
    try{
        let task = await TaskModel.find()
        return res.status(200).send({status:true,msg:"task list",data:task})
    }
    catch(err){
        return res.status(500).send({status:false,msg:err.message})
    }
}
module.exports.getTaskbyId = async (req,res)=>{
    try{
        let taskId = req.params.taskId
        let task = await TaskModel.findById(taskId)
        if(!task){
            return res.status(404).send({status:false,msg:"task not found"})
        }
        return res.status(200).send({status:true,msg:"task details",data:task})
    }
    catch(err){
        return res.status(500).send({status:false,msg:err.message})
    }
}
module.exports.updateTask = async (req,res)=>{
    try{
        let taskId = req.params.taskId
        let data = req.body
        let task = await TaskModel.findByIdAndUpdate(taskId,data,{new:true})
        if(!task){
            return res.status(404).send({status:false,msg:"task not found"})
        }
        return res.status(200).send({status:true,msg:"task updated successfully",data:task})
    }
    catch(err){
        return res.status(500).send({status:false,msg:err.message})
    }
}
module.exports.deleteTask = async (req,res)=>{
    try{
        let taskId = req.params.taskId
        let task = await TaskModel.findByIdAndDelete(taskId)
        if(!task){
            return res.status(404).send({status:false,msg:"task not found"})
        }   
        return res.status(200).send({status:true,msg:"task deleted successfully",data:await TaskModel.find()})
    }
    catch(err){
        return res.status(500).send({status:false,msg:err.message})
    }
}
