
import { useEffect, useState } from "react";
import API from "../../components/api";

function AllProjects() {

    const [projects, setProjects] = useState([]);
    const [editId, setEditId] = useState(null);

    const [editData, setEditData] = useState({
        projectName: "",
        description: "",
        teamLeader: "",
        teamMembers: []
    });

    // Get all projects
    useEffect(() => {
        const getProjects = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/projects/all", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success) {
                    setProjects(response.data.data);
                }
            }
            catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

        getProjects();
    }, []);

    // Edit project
    const handleEdit = (project) => {
        setEditId(project._id);

        setEditData({
            projectName: project.projectName,
            description: project.description,
            teamLeader: project.teamLeader?._id || "",
            teamMembers: project.teamMembers?.map(
                (member) => member._id
            ) || []
        });
    };

    // Update project
    const handleUpdate = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.put("/api/projects/update", {
                id: editId,
                projectName: editData.projectName,
                description: editData.description,
                teamLeader: editData.teamLeader,
                teamMembers: editData.teamMembers
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                alert("Project updated successfully");

                setEditId(null);

                const result = await API.get("/api/projects/all", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setProjects(result.data.data);
            }
        }
        catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Project update failed");
        }
    };

    // Delete project
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            const response = await API.delete("/api/projects/delete", {
                data: { id },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                alert("Project deleted successfully");

                setProjects((previous) =>
                    previous.filter((project) => project._id !== id)
                );
            }
        }
        catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Project deletion failed");
        }
    };

    return (
        <div className="p-5">

            <h2 className="text-2xl font-bold mb-5">
                All Projects
            </h2>

            <table className="w-full border border-collapse">

                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">Project Name</th>
                        <th className="border p-2">Description</th>
                        <th className="border p-2">Team Leader</th>
                        <th className="border p-2">Team Members</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {projects.map((project) => (

                        <tr key={project._id}>

                            <td className="border p-2">
                                {project.projectName}
                            </td>

                            <td className="border p-2">
                                {project.description}
                            </td>

                            <td className="border p-2">
                                {project.teamLeader?.name || "N/A"}
                            </td>

                            <td className="border p-2">
                                {project.teamMembers
                                    ?.map((member) => member.name)
                                    .join(", ")}
                            </td>

                            <td className="border p-2 text-center">

                                <button
                                    onClick={() => handleEdit(project)}
                                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(project._id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                    {projects.length === 0 && (
                        <tr>
                            <td colSpan="5" className="border p-3 text-center">
                                No projects found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

            {/* Edit Form */}
            {editId && (
                <div className="mt-6 border p-5 rounded">

                    <h3 className="text-xl font-bold mb-4">
                        Edit Project
                    </h3>

                    <label>Project Name</label>

                    <input
                        type="text"
                        value={editData.projectName}
                        onChange={(e) =>
                            setEditData({
                                ...editData,
                                projectName: e.target.value
                            })
                        }
                        className="w-full border p-2 rounded mb-3"
                    />

                    <label>Description</label>

                    <textarea
                        value={editData.description}
                        onChange={(e) =>
                            setEditData({
                                ...editData,
                                description: e.target.value
                            })
                        }
                        className="w-full border p-2 rounded mb-3"
                    />

                    <button
                        onClick={handleUpdate}
                        className="bg-green-600 text-white px-4 py-2 rounded mr-2"
                    >
                        Update Project
                    </button>

                    <button
                        onClick={() => setEditId(null)}
                        className="bg-gray-500 text-white px-4 py-2 rounded"
                    >
                        Cancel
                    </button>

                </div>
            )}

        </div>
    );
}

export default AllProjects;
