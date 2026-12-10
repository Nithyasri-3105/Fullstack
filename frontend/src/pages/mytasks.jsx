
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";
import taskStatusSchema from "../components/FormSchema/taskstatusschema";

function MyTasks() {
    const [tasks, setTasks] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(taskStatusSchema)
    });

    useEffect(() => {
        getMyTasks();
    }, []);

    const getMyTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/tasks/mytasks", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTasks(response.data.data);
        }
        catch (error) {
            console.log(error.response?.data);
        }
    };

    const updateStatus = async (taskId, status) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.patch(
                "/api/tasks/status",
                {
                    taskId,
                    status
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Task status updated successfully");
                getMyTasks();
                reset();
            }
        }
        catch (error) {
            console.log(error.response?.data);
            alert(error.response?.data?.message || "Update failed");
        }
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h1 className="text-2xl font-bold text-center mb-6">
                My Tasks
            </h1>

            {tasks.length === 0 ? (
                <p className="text-center">No tasks assigned yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {tasks.map((task) => (
                        <div
                            key={task._id}
                            className="bg-white p-5 rounded-lg shadow border"
                        >
                            <h2 className="text-xl font-bold mb-2">
                                {task.title}
                            </h2>

                            <p className="mb-3">{task.description}</p>

                            <p>
                                <b>Priority:</b> {task.priority}
                            </p>

                            <p>
                                <b>Due Date:</b>{" "}
                                {new Date(task.dueDate).toLocaleDateString()}
                            </p>

                            <p className="mb-4">
                                <b>Current Status:</b> {task.status}
                            </p>

                            <form
                                onSubmit={handleSubmit((data) =>
                                    updateStatus(task._id, data.status)
                                )}
                            >
                                <label className="block mb-2 font-medium">
                                    Update Status
                                </label>

                                <select
                                    {...register("status")}
                                    defaultValue={task.status}
                                    className="w-full border p-2 rounded mb-2"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>

                                {errors.status && (
                                    <p className="text-red-500 text-sm">
                                        {errors.status.message}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
                                >
                                    Update Status
                                </button>
                            </form>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyTasks;
