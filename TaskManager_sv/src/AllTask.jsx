import React from 'react'
import axios from 'axios'
export default function AllTask() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [taskui,setTaskui] = React.useState()
  let allTask = async () => {
    try {
     console.log(`${apiUrl}task/getAllTasks`)
    const response = await axios.get(`${apiUrl}task/getAllTasks`)
   
    console.log(response.data.data)
    let  ui = response.data.data.map((task)=>{
      return (
        <div key={task._id}>
          <h2>{task.title}</h2>
          <p>{task.description}</p>
          <p>{task.status}</p>
        </div>
      ) 
    })
    setTaskui(ui)
}
    catch (error) {
      console.log(error)
    }
  }
  allTask()
  return (
    <div>AllTask <br />
    {taskui}</div>
  )
}