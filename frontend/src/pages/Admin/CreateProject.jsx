
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../../components/api";
import projectSchema from "../../components/FormSchema/projectschema";

function CreateProject() {

    const [teams, setTeams] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            projectName: "",
            description: "",
            team: ""
        }
    });

    // Fetch all teams
    useEffect(() => {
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

        getTeams();
    }, []);

    // Create Project
    const onSubmit = async (data) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/projects/add",
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Project created successfully");
                reset();
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Project creation failed");
        }
    };

    return (
        <div className="p-5 max-w-xl mx-auto">

            <h2 className="text-2xl font-bold mb-5">
                Create Project
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label>Project Name</label>
                <input
                    type="text"
                    {...register("projectName")}
                    placeholder="Enter project name"
                    className="w-full border p-2 rounded mb-1"
                />
                <p className="text-red-500 mb-3">
                    {errors.projectName?.message}
                </p>

                <label>Description</label>
                <textarea
                    {...register("description")}
                    placeholder="Enter description"
                    className="w-full border p-2 rounded mb-1"
                />
                <p className="text-red-500 mb-3">
                    {errors.description?.message}
                </p>

                <label>Select Team</label>
                <select
                    {...register("team")}
                    className="w-full border p-2 rounded mb-3"
                >
                    <option value="">Select Team</option>

                    {teams.map((team) => (
                        <option key={team._id} value={team._id}>
                            {team.teamName}
                        </option>
                    ))}
                </select>

                <p className="text-red-500 mb-3">
                    {errors.team?.message}
                </p>

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 rounded"
                >
                    Create Project
                </button>

            </form>
        </div>
    );
}

export default CreateProject;
