import { ArkosRouter } from "arkos";
import { RouteHook } from "arkos";
import expenseCategoryPolicy from "./expense-category.policy";

export const hook: RouteHook<"prisma"> = {
  createOne: { authentication: expenseCategoryPolicy.Create },
  findMany: { authentication: expenseCategoryPolicy.View },
  findOne: { authentication: expenseCategoryPolicy.View },
  updateOne: { authentication: expenseCategoryPolicy.Update },
  deleteOne: { authentication: expenseCategoryPolicy.Delete },
};

const expenseCategoryRouter = ArkosRouter({
  openapi: { tags: ["Expense Categories"] },
});

export default expenseCategoryRouter;
