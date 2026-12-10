
import { useEffect, useState } from "react";
import API from "../../components/api";

function AllTasks() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const getTasks = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/tasks/all", {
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

    return (
        <div className="p-5">
            <h2 className="text-2xl font-bold mb-4">All Tasks</h2>

            {tasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border p-2">Title</th>
                            <th className="border p-2">Description</th>
                            <th className="border p-2">Assigned To</th>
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
                                    {task.assignedTo?.name || task.assignedTo}
                                </td>
                                <td className="border p-2">{task.priority}</td>
                                <td className="border p-2">
                                    {new Date(task.dueDate).toLocaleDateString()}
                                </td>
                                <td className="border p-2">{task.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default AllTasks;
