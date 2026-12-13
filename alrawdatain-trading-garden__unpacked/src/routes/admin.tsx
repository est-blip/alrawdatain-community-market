import { createFileRoute, redirect } from "@tanstack/react-router";

// Keep previously shared links valid without exposing an administration page.
export const Route = createFileRoute("/admin")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301, replace: true });
  },
});
