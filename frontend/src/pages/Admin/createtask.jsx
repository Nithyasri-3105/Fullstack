
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";
import taskSchema from "../../components/FormSchema/taskschema";

function CreateTask() {

    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(taskSchema),
        defaultValues: {
            title: "",
            description: "",
            project: "",
            assignedTo: "",
            priority: "Medium",
            dueDate: ""
        }
    });

    const selectedProject = watch("project");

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

            } catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

        getProjects();
    }, []);

    // Clear assigned user when project changes
    useEffect(() => {
        setValue("assignedTo", "");
    }, [selectedProject, setValue]);

    // Get selected project team members
    const selectedData = projects.find(
        (project) => project._id === selectedProject
    );

    const members = selectedData?.team?.teamMembers || [];

    // Create Task
    const onSubmit = async (data) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/tasks/add",
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Task created successfully");
                navigate("/admin/dashboard");
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Task creation failed");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg"
            >

                <h1 className="text-2xl font-bold text-center mb-6">
                    Create Task
                </h1>

                <label className="block font-semibold mb-1">
                    Task Title
                </label>

                <input
                    type="text"
                    placeholder="Enter task title"
                    {...register("title")}
                    className="w-full border p-2 rounded mb-1"
                />

                <p className="text-red-500 text-sm mb-3">
                    {errors.title?.message}
                </p>

                <label className="block font-semibold mb-1">
                    Description
                </label>

                <textarea
                    placeholder="Enter task description"
                    {...register("description")}
                    className="w-full border p-2 rounded mb-1"
                />

                <p className="text-red-500 text-sm mb-3">
                    {errors.description?.message}
                </p>

                <label className="block font-semibold mb-1">
                    Select Project
                </label>

                <select
                    {...register("project")}
                    className="w-full border p-2 rounded mb-3"
                >
                    <option value="">Select Project</option>

                    {projects.map((project) => (
                        <option key={project._id} value={project._id}>
                            {project.projectName}
                        </option>
                    ))}
                </select>

                <p className="text-red-500 text-sm mb-3">
                    {errors.project?.message}
                </p>

                <label className="block font-semibold mb-1">
                    Assign To
                </label>

                <select
                    {...register("assignedTo")}
                    className="w-full border p-2 rounded mb-1"
                    disabled={!selectedProject}
                >
                    <option value="">Select Team Member</option>

                    {members.map((member) => (
                        <option key={member._id} value={member._id}>
                            {member.name}
                        </option>
                    ))}
                </select>

                <p className="text-red-500 text-sm mb-3">
                    {errors.assignedTo?.message}
                </p>

                <label className="block font-semibold mb-1">
                    Priority
                </label>

                <select
                    {...register("priority")}
                    className="w-full border p-2 rounded mb-3"
                >
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                    <option value="High">High</option>
                </select>

                <label className="block font-semibold mb-1">
                    Due Date
                </label>

                <input
                    type="date"
                    {...register("dueDate")}
                    className="w-full border p-2 rounded mb-1"
                />

                <p className="text-red-500 text-sm mb-3">
                    {errors.dueDate?.message}
                </p>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    Create Task
                </button>

            </form>
        </div>
    );
}

export default CreateTask;
