
import { z } from "zod";

const taskschema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(5, "Description is required"),
    assignedTo: z.string().min(1, "Please enter User ID"),
    priority: z.enum(["Low", "Medium", "High"]),
    dueDate: z.string().min(1, "Due date is required")
});

export default taskschema;
