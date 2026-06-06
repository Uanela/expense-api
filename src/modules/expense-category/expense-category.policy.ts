import { ArkosPolicy } from "arkos";

const expenseCategoryPolicy = ArkosPolicy("expense-category")
  .rule("Create", {
    roles: ["User", "Admin"],
    name: "Create Expense Category",
    description: "Permission to create new expense category records",
  })
  .rule("View", {
    roles: ["User", "Admin"],
    name: "View Expense Category",
    description: "Permission to view expense category records",
  })
  .rule("Update", {
    roles: ["Admin"],
    name: "Update Expense Category",
    description: "Permission to update existing expense category records",
  })
  .rule("Delete", {
    roles: ["Admin"],
    name: "Delete Expense Category",
    description: "Permission to delete expense category records",
  });

export default expenseCategoryPolicy;
