const express = require("express")
const app = express()
const taskRoute = require("./routes/TaskRoute")
const userRoute = require("./routes/UserRoute")
const cors = require("cors")
const path = require("path")
app.use(cors())
const port = 3000
const db = require("./config/connection")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/task",taskRoute)
app.use("/user",userRoute)

app.use('/uploads/', express.static(
    path.join(__dirname, 'uploads')
));
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})