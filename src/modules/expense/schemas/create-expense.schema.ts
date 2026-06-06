import { z } from "zod";
import { ExpenseType } from "@prisma/client";

const CreateExpenseSchema = z.object({
  type: z.nativeEnum(ExpenseType),
  amount: z.number(),
  category: z.object({ id: z.string().min(1) }),
  description: z.string().optional(),
});

export default CreateExpenseSchema;

export type CreateExpenseSchemaType = z.infer<typeof CreateExpenseSchema>;
