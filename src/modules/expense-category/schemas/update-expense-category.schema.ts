import { z } from "zod";

const UpdateExpenseCategorySchema = z.object({
  name: z.string().optional(),
  color: z.string().optional()
});

export default UpdateExpenseCategorySchema;

export type UpdateExpenseCategorySchemaType = z.infer<typeof UpdateExpenseCategorySchema>;
