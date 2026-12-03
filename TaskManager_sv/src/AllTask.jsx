
import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function AllTask() {

    const apiUrl = import.meta.env.VITE_API_URL

    const [tasks, setTasks] = useState([])
    const [editId, setEditId] = useState(null)

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: ''
    })

    const [msg, setMsg] = useState('')

    // Get all tasks
    const allTask = async () => {
        try {
            const response = await axios.get(
                `${apiUrl}task/getAllTasks`
            )

            setTasks(response.data.data)

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        allTask()
    }, [msg])

    // Edit task
    const editTask = (task) => {

        setEditId(task._id)

        setFormData({
            title: task.title,
            description: task.description,
            status: task.status
        })
    }

    // Handle input changes
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // Cancel edit
    const cancelEdit = () => {
        setEditId(null)

        setFormData({
            title: '',
            description: '',
            status: ''
        })
    }

    // Update task
    const updateTask = async (taskId) => {
        try {

            const response = await axios.put(
                `${apiUrl}task/updateTask/${taskId}`,
                formData
            )

            const updatedTask = response.data.data

            setTasks(prevTasks =>
                prevTasks.map(task =>
                    task._id === taskId ? updatedTask : task
                )
            )

            cancelEdit()

        } catch (error) {
            console.log(error)
        }
    }

    // Delete task
    const DeleteTask = async (taskId) => {
        try {

            const confirmDelete = window.confirm(
                "Are you sure you want to delete this task?"
            )

            if (!confirmDelete) return

            const response = await axios.delete(
                `${apiUrl}task/deleteTask/${taskId}`
            )

            setTasks(prevTasks =>
                prevTasks.filter(task => task._id !== taskId)
            )

            setMsg(response.data.msg)

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-8">

            <div className="max-w-6xl mx-auto">

                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                    All Tasks
                </h2>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full text-left border-collapse">

                            <thead className="bg-blue-600 text-white">

                                <tr>
                                    <th className="px-6 py-4">Title</th>
                                    <th className="px-6 py-4">Description</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-center">Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {tasks.map((task) => (

                                    <tr
                                        key={task._id}
                                        className="border-b border-gray-200 hover:bg-gray-50 transition"
                                    >

                                        {/* Title */}
                                        <td className="px-6 py-4">

                                            {editId === task._id ?

                                                <input
                                                    name="title"
                                                    value={formData.title}
                                                    onChange={handleChange}
                                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-blue-400"
                                                />

                                                : <span className="font-semibold text-gray-800">
                                                    {task.title}
                                                </span>
                                            }

                                        </td>

                                        {/* Description */}
                                        <td className="px-6 py-4 text-gray-600">

                                            {editId === task._id ?

                                                <input
                                                    name="description"
                                                    value={formData.description}
                                                    onChange={handleChange}
                                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-blue-400"
                                                />

                                                : task.description
                                            }

                                        </td>

                                        {/* Status */}
                                        <td className="px-6 py-4">

                                            {editId === task._id ?

                                                <select
                                                    name="status"
                                                    value={formData.status}
                                                    onChange={handleChange}
                                                    className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Completed">Completed</option>
                                                    <option value="In Progress">In Progress</option>
                                                </select>

                                                :

                                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                    task.status === 'Completed'
                                                        ? 'bg-green-100 text-green-700'
                                                        : task.status === 'In Progress'
                                                        ? 'bg-yellow-100 text-yellow-700'
                                                        : 'bg-red-100 text-red-700'
                                                }`}>
                                                    {task.status}
                                                </span>

                                            }

                                        </td>

                                        {/* Actions */}
                                        <td className="px-6 py-4">

                                            <div className="flex justify-center gap-2">

                                                {editId === task._id ?

                                                    <>
                                                        <button
                                                            onClick={() => updateTask(task._id)}
                                                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                                                        >
                                                            Update
                                                        </button>

                                                        <button
                                                            onClick={cancelEdit}
                                                            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </>

                                                    :

                                                    <>
                                                        <button
                                                            onClick={() => editTask(task)}
                                                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            onClick={() => DeleteTask(task._id)}
                                                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                                                        >
                                                            Delete
                                                        </button>
                                                    </>

                                                }

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                                {tasks.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="text-center py-8 text-gray-500">
                                            No Tasks Found
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}
