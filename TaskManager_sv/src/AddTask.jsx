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
   
<div className='min-h-screen bg-gray-100 flex justify-center items-center p-5'>

    <div className='bg-white w-full max-w-md p-8 rounded-xl shadow-lg'>

        <h1 className='text-2xl font-bold text-center text-blue-600 mb-6'>
            Add Task
        </h1>

        <div className='flex flex-col gap-2 mb-4'>
            <label className='font-semibold text-gray-700'>Title</label>
            <input
                type="text"
                ref={titleref}
                placeholder="Enter task title"
                className='border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500'
            />
        </div>

        <div className='flex flex-col gap-2 mb-4'>
            <label className='font-semibold text-gray-700'>Description</label>
            <input
                type="text"
                ref={descriptionref}
                placeholder="Enter description"
                className='border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500'
            />
        </div>

        <div className='flex flex-col gap-2 mb-6'>
            <label className='font-semibold text-gray-700'>Status</label>
            <input
                type="text"
                ref={statusref}
                placeholder="Enter status"
                className='border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500'
            />
        </div>

        <button
            onClick={addTask}
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300'
        >
            Add Task
        </button>

    </div>
</div>

  )
}