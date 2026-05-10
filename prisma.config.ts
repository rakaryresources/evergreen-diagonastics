import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",

  migrations: {
    path: "prisma/migrations",
  },

  datasource: {
    url: env("DIRECT_URL"),
    // @ts-expect-error — directUrl is supported by Prisma CLI internally but not yet typed in prisma/config 7.x
    directUrl: env("DIRECT_URL"),
  },
});
