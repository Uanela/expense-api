import { defineConfig } from "arkos/config";

const arkosConfig = defineConfig({
  authentication: {
    mode: "static",
    login: {
      allowedUsernames: ["email"],
    },
  },
  routers: {
    strict: "no-bulk",
  },
  validation: {
    resolver: "zod",
  },
  swagger: {
    mode: "zod",
    strict: false,
  },
  middlewares: {
    cors: {
      credentials: true,
      origin: true,
    },
  },
});

export default arkosConfig;
