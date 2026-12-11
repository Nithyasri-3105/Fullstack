import { z } from "zod";

const taskSchema = z.object({
    title: z.string().min(1, "Task title is required"),

    description: z.string().min(1, "Description is required"),

    project: z.string().min(1, "Please select a project"),

    assignedTo: z.string().min(1, "Please select a team member"),

    priority: z.enum(["Low", "Medium", "High"]),

    dueDate: z.string().min(1, "Due date is required")
});

export default taskSchema;