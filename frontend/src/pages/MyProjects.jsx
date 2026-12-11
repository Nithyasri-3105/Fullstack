import { useEffect, useState } from "react";
import API from "../components/api";

function MyProjects() {

    const [projects, setProjects] = useState([]);

    // Get logged-in user's projects
    useEffect(() => {
        const getMyProjects = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/projects/myprojects", {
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

        getMyProjects();
    }, []);

    const updateStatus = async (projectId, status) => {
    try {
        const token = localStorage.getItem("token");

        const response = await API.patch("/api/projects/status", {
            projectId,
            status
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (response.data.success) {
            setProjects((prev) =>
                prev.map((project) =>
                    project._id === projectId
                        ? { ...project, status }
                        : project
                )
            );

            alert("Project status updated");
        }
    } catch (error) {
        alert(error.response?.data?.message || "Status update failed");
    }
};

    return (
        <div className="p-5">

            <h2 className="text-2xl font-bold mb-5">
                My Projects
            </h2>

            <table className="w-full border border-collapse">

                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">Project Name</th>
                        <th className="border p-2">Description</th>
                        <th className="border p-2">Team Leader</th>
                        <th className="border p-2">Team Members</th>
                        <th className="border p-2">Status</th>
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
    {project.team?.teamLeader?.name || "N/A"}
</td>
                           <td className="border p-2">
    {project.team?.teamMembers
        ?.map((member) => member.name)
        .join(", ") || "N/A"}
</td>
<td className="border p-2">
    {project.isTeamLeader ? (
        <select
            value={project.status}
            onChange={(e) =>
                updateStatus(project._id, e.target.value)
            }
            className="border p-2 rounded"
        >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
        </select>
    ) : (
        project.status
    )}
</td>
                        </tr>

                    ))}

                    {projects.length === 0 && (
                        <tr>
                            <td colSpan="5" className="border p-3 text-center">
                                No projects assigned to you
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default MyProjects;