
import { useEffect, useState } from "react";
import API from "../../components/api";

function AllTeams() {

    const [teams, setTeams] = useState([]);

    const getTeams = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/teams/all", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTeams(response.data);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getTeams();
    }, []);

    return (
        <div className="p-5">

            <h2 className="text-2xl font-bold mb-5">
                View Teams
            </h2>

            <table className="w-full border">

                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">Team Name</th>
                        <th className="border p-2">Team Leader</th>
                        <th className="border p-2">Team Members</th>
                    </tr>
                </thead>

                <tbody>
                    {teams.map((team) => (
                        <tr key={team._id}>
                            <td className="border p-2">
                                {team.teamName}
                            </td>

                            <td className="border p-2">
                                {team.teamLeader?.name}
                            </td>

                            <td className="border p-2">
                                {team.teamMembers?.map((member) => member.name).join(", ")}
                            </td>
                        </tr>
                    ))}

                    {teams.length === 0 && (
                        <tr>
                            <td colSpan="3" className="text-center p-3">
                                No teams found
                            </td>
                        </tr>
                    )}
                </tbody>

            </table>

        </div>
    );
}

export default AllTeams;
