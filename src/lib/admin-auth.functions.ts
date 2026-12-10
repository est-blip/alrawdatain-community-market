import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { signInAdmin } from "./admin-auth.server";

export const adminSignIn = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z.object({ username: z.string().trim().min(1).max(120), password: z.string().min(1).max(200) }).parse(input),
  )
  .handler(async ({ data }) => signInAdmin(data.username, data.password));
