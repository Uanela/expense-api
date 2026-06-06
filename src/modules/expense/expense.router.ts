import { ArkosRouter } from "arkos";
import { RouteHook } from "arkos";
import expensePolicy from "./expense.policy";

export const hook: RouteHook<"prisma"> = {
  createOne: { authentication: expensePolicy.Create },
  findMany: { authentication: expensePolicy.View },
  findOne: { authentication: expensePolicy.View },
  updateOne: { authentication: expensePolicy.Update },
  deleteOne: { authentication: expensePolicy.Delete },
};

const expenseRouter = ArkosRouter({
  openapi: { tags: ["Expenses"] },
});

export default expenseRouter;
