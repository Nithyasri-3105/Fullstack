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

                        </tr>

                    ))}

                    {projects.length === 0 && (
                        <tr>
                            <td colSpan="4" className="border p-3 text-center">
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