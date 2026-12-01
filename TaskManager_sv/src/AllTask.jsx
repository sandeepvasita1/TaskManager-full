import React from 'react'
import axios from 'axios'
export default function AllTask() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [taskui,setTaskui] = React.useState()
  let DeleteTask = async (id) => {
    try {
      let response = await axios.delete(`${apiUrl}task/deleteTask/${id}`)
      console.log(response)
    }
    catch (error) {
      console.log(error)
    }
  }
  let allTask = async () => {
    try {
     console.log(`${apiUrl}task/getAllTasks`)
    const response = await axios.get(`${apiUrl}task/getAllTasks`)
   
    console.log(response.data.data)
    let  ui = response.data.data.map((task)=>{
      return (
       
<div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-4 gap-5">

    <div
        key={task._id}
        className="border border-gray-300 rounded-xl p-5 bg-white shadow-md hover:shadow-xl transition duration-300"
    >
        <h2 className="text-xl font-bold text-gray-800 mb-3">
            {task.title}
        </h2>

        <p className="text-gray-600 mb-3">
            {task.description}
        </p>

        <p className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm inline-block font-semibold">
            {task.status}
        </p>
        <button
            onClick={() => DeleteTask(task._id)}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300"
        >
            Delete Task
        </button>
    </div>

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