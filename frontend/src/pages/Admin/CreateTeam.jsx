
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Select from "react-select";
import API from "../../components/api";

function CreateTeam() {

    const [users, setUsers] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        setValue
    } = useForm({
        defaultValues: {
            teamName: "",
            teamLeader: "",
            teamMembers: []
        }
    });

    // Fetch users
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

    // Create Team
    const onSubmit = async (data) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/teams/create",
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.status === 201) {
                alert("Team created successfully");
                reset();
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Team creation failed");
        }
    };

    return (
        <div className="p-5 max-w-xl mx-auto">

            <h2 className="text-2xl font-bold mb-5">
                Create Team
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label>Team Name</label>
                <input
                    type="text"
                    {...register("teamName")}
                    placeholder="Enter team name"
                    className="w-full border p-2 rounded mb-3"
                />

                <label>Team Leader</label>
                <select
                    {...register("teamLeader")}
                    className="w-full border p-2 rounded mb-3"
                >
                    <option value="">Select Team Leader</option>

                    {users.map((user) => (
                        <option key={user._id} value={user._id}>
                            {user.name}
                        </option>
                    ))}
                </select>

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
                            selected.map((item) => item.value)
                        );
                    }}
                    placeholder="Select Team Members..."
                    className="mb-3"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 rounded"
                >
                    Create Team
                </button>

            </form>
        </div>
    );
}

export default CreateTeam;
