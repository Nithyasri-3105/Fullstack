
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Select from "react-select";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../../components/api";
import projectSchema from "../../components/FormSchema/projectschema";

function CreateProject() {

    const [users, setUsers] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            projectName: "",
            description: "",
            teamLeader: "",
            teamMembers: []
        }
    });

    // Fetch all users
    useEffect(() => {
        const getUsers = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getusers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success) {
                    setUsers(response.data.data);
                }

            } catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

        getUsers();
    }, []);

    // Add Project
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

                <label>Team Leader</label>
                <select
                    {...register("teamLeader")}
                    className="w-full border p-2 rounded mb-1"
                >
                    <option value="">Select Team Leader</option>

                    {users.map((user) => (
                        <option key={user._id} value={user._id}>
                            {user.name}
                        </option>
                    ))}
                </select>
                <p className="text-red-500 mb-3">
                    {errors.teamLeader?.message}
                </p>

               <label>Team Members</label>

<Select
    isMulti
    options={users.map((user) => ({
        value: user._id,
        label: user.name
    }))}
    onChange={(selected) => {
        setValue(
            "teamMembers",
            selected.map((item) => item.value),
            { shouldValidate: true }
        );
    }}
    placeholder="Select Team Members..."
    className="mb-3"
/>

<p className="text-red-500 mb-3">
    {errors.teamMembers?.message}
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
