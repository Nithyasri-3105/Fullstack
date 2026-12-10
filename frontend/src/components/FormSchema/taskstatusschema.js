
import { z } from "zod";

const taskStatusSchema = z.object({
    status: z.enum(["Pending", "In Progress", "Completed"])
});

export default taskStatusSchema;
