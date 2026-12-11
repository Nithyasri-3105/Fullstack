import { z } from "zod";

const projectSchema = z.object({
    projectName: z.string().min(1, "Project name is required"),

    description: z.string().min(1, "Description is required"),

    team: z.string().min(1, "Please select a team")
});

export default projectSchema;