const express = require("express")
const app = express()
const taskRoute = require("./routes/TaskRoute")
const cors = require("cors")
app.use(cors())
const port = 3000
const db = require("./config/connection")

app.use(express.json())
app.use("/task",taskRoute)
app.use(express.urlencoded({extended:true}))

app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})