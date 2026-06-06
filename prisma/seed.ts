import prisma from "../src/utils/prisma";
import { authService } from "arkos/services";

const data = {
  name: "Super Administrador",
  email: "super@expenses.com",
  password: await authService.hashPassword("PasswordForte123"),
  isSuperUser: true,
};

await prisma.user.upsert({
  where: {
    email: data.email,
  },
  create: data,
  update: data,
});
