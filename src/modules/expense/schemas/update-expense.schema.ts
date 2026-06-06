import { z } from "zod";
import { ExpenseType } from "@prisma/client";

const UpdateExpenseSchema = z.object({
  type: z.nativeEnum(ExpenseType).optional(),
  amount: z.number().optional(),
  category: z.object({ id: z.string().min(1) }).optional(),
  description: z.string().optional(),
});

export default UpdateExpenseSchema;

export type UpdateExpenseSchemaType = z.infer<typeof UpdateExpenseSchema>;
