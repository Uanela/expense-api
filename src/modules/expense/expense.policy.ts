import { ArkosPolicy } from "arkos";

const expensePolicy = ArkosPolicy("expense")
  .rule("Create", {
    roles: ["User", "Admin"],
    name: "Create Expense",
    description: "Permission to create new expense records",
  })
  .rule("View", {
    roles: ["User", "Admin"],
    name: "View Expense",
    description: "Permission to view expense records",
  })
  .rule("ViewAny")
  .rule("Update", {
    roles: ["User", "Admin"],
    name: "Update Expense",
    description: "Permission to update existing expense records",
  })
  .rule("UpdateAny")
  .rule("Delete", {
    roles: ["User", "Admin"],
    name: "Delete Expense",
    description: "Permission to delete expense records",
  })
  .rule("DeleteAny");

export default expensePolicy;
