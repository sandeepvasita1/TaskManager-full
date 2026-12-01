import React from 'react'
import axios from 'axios'
import {useRef} from 'react'
export default function AddTask() {
    const apiUrl = import.meta.env.VITE_API_URL;
    let titleref = useRef()
    let descriptionref = useRef()
    let statusref = useRef()
    let addTask = async () => {
        try {
            let reqdata = {"title":titleref.current.value,
                "description":descriptionref.current.value,
                "status":statusref.current.value
            }
            let resonse = await axios.post(`${apiUrl}task/createTask`,reqdata)
            console.log(resonse)
        }
        catch (error) {
            console.log(error)
        }
    }
    //  title:String,
    // description:String, 
    // status:String})
  return (
    <div>

        <h1>Add Task</h1>
        <label htmlFor="">Title</label> <input type="text" ref={titleref} />
        <label htmlFor="">Description</label> <input type="text" ref={descriptionref} />
        <label htmlFor="">Status</label> <input type="text" ref={statusref} />
        <button onClick={addTask}>Add Task</button>
    </div>
  )
}