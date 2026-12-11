
import { useEffect, useState } from "react";
import API from "../../components/api";

function AllProjects() {

    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [editId, setEditId] = useState(null);

    const [editData, setEditData] = useState({
        projectName: "",
        description: "",
        team: ""
    });

    // Get all projects and teams
    useEffect(() => {
        const getData = async () => {
            try {
                const token = localStorage.getItem("token");

                const projectResponse = await API.get("/api/projects/all", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const teamResponse = await API.get("/api/teams/all", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (projectResponse.data.success) {
                    setProjects(projectResponse.data.data);
                }

                setTeams(teamResponse.data);

            } catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

        getData();
    }, []);

    // Edit project
    const handleEdit = (project) => {
        setEditId(project._id);

        setEditData({
            projectName: project.projectName,
            description: project.description,
            team: project.team?._id || ""
        });
    };

    // Update project
    const handleUpdate = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.put(
                "/api/projects/update",
                {
                    id: editId,
                    projectName: editData.projectName,
                    description: editData.description,
                    team: editData.team
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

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

        } catch (error) {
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

            const response = await API.delete(
                "/api/projects/delete",
                {
                    data: { id },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Project deleted successfully");

                setProjects((previous) =>
                    previous.filter((project) => project._id !== id)
                );
            }

        } catch (error) {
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
                        <th className="border p-2">Team Name</th>
                        <th className="border p-2">Team Leader</th>
                        <th className="border p-2">Team Members</th>
                        <th className="border p-2">Status</th>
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
                                {project.team?.teamName || "N/A"}
                            </td>

                            <td className="border p-2">
                                {project.team?.teamLeader?.name || "N/A"}
                            </td>

                            <td className="border p-2">
                                {project.team?.teamMembers
                                    ?.map((member) => member.name)
                                    .join(", ")}
                            </td>
<td className="border p-2">
    {project.status || "Pending"}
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
                            <td colSpan="6" className="border p-3 text-center">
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

                    <label>Select Team</label>

                    <select
                        value={editData.team}
                        onChange={(e) =>
                            setEditData({
                                ...editData,
                                team: e.target.value
                            })
                        }
                        className="w-full border p-2 rounded mb-3"
                    >
                        <option value="">Select Team</option>

                        {teams.map((team) => (
                            <option key={team._id} value={team._id}>
                                {team.teamName}
                            </option>
                        ))}
                    </select>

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
