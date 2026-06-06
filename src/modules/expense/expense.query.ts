import { Prisma } from "@prisma/client";
import { PrismaQueryOptions } from "arkos/prisma";

const expenseQueryOptions: PrismaQueryOptions<Prisma.ExpenseDelegate> = {
  global: {},
  find: {
    include: {
      user: {
        omit: {
          password: true,
        },
      },
    },
  },
  findOne: {},
  findMany: {},
  update: {},
  updateMany: {},
  updateOne: {},
  create: {},
  createMany: {},
  createOne: {},
  save: {},
  saveMany: {},
  saveOne: {},
  delete: {},
  deleteMany: {},
  deleteOne: {},
};

export default expenseQueryOptions;
