import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blocks/")({
  beforeLoad: () => {
    throw redirect({ to: "/blocks/$block", params: { block: "login" }, replace: true });
  },
});
