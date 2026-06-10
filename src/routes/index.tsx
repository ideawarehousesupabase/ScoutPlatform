import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getSession } from "@/lib/auth";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [target, setTarget] = useState<string | null>(null);
  useEffect(() => {
    setTarget(getSession() ? "/dashboard" : "/login");
  }, []);
  if (!target) return <div className="min-h-screen bg-background" />;
  return <Navigate to={target} />;
}
