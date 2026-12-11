
import { useEffect, useState } from "react";
import API from "../components/api";

function MyTasks() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const getTasks = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/tasks/mytasks", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success) {
                    setTasks(response.data.data);
                }
            } catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

        getTasks();
    }, []);

    const updateStatus = async (taskId, newStatus) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.patch("/api/tasks/status", {
                taskId: taskId,
                status: newStatus
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setTasks((prevTasks) =>
                    prevTasks.map((task) =>
                        task._id === taskId
                            ? { ...task, status: newStatus }
                            : task
                    )
                );

                alert("Status updated successfully");
            }
        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Status update failed");
        }
    };

    return (
        <div className="p-5">
            <h2 className="text-2xl font-bold mb-4">My Tasks</h2>

            {tasks.length === 0 ? (
                <p>No tasks assigned.</p>
            ) : (
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border p-2">Title</th>
                            <th className="border p-2">Description</th>
                            <th className="border p-2">Project</th>
                            <th className="border p-2">Priority</th>
                            <th className="border p-2">Due Date</th>
                            <th className="border p-2">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task._id}>
                                <td className="border p-2">{task.title}</td>
                                <td className="border p-2">{task.description}</td>
                                <td className="border p-2">
                                    {task.project?.projectName || "N/A"}
                                </td>
                                <td className="border p-2">{task.priority}</td>
                                <td className="border p-2">
                                    {new Date(task.dueDate).toLocaleDateString()}
                                </td>
                                <td className="border p-2">
                                    <select
                                        value={task.status}
                                        onChange={(e) =>
                                            updateStatus(task._id, e.target.value)
                                        }
                                        className="border p-2 rounded"
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default MyTasks;
