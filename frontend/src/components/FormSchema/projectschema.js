
import { z } from "zod";

const projectSchema = z.object({
    projectName: z.string().min(3, "Project name must be at least 3 characters"),

    description: z.string().min(5, "Description must be at least 5 characters"),

    teamLeader: z.string().min(1, "Please select a team leader"),

    teamMembers: z.array(z.string()).min(1, "Please select at least one team member")
});

export default projectSchema;
