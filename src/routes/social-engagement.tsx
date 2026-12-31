import { createFileRoute, redirect } from "@tanstack/react-router";

// Removed product page: old links lead to Juno AI.
export const Route = createFileRoute("/social-engagement")({
  beforeLoad: () => {
    throw redirect({ to: "/features" });
  },
});
