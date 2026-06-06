import { z } from "zod";

const CreateExpenseCategorySchema = z.object({
  name: z.string(),
  color: z.string()
});

export default CreateExpenseCategorySchema;

export type CreateExpenseCategorySchemaType = z.infer<typeof CreateExpenseCategorySchema>;
