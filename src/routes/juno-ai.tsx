import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/juno-ai")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
