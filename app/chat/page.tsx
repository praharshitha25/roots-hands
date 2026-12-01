"use client";

import AppShell from "@/components/AppShell";
import AssistantPanel from "@/components/assistant/AssistantPanel";
import { useAuth } from "@/context/AuthContext";

/** Full-screen version of the help assistant (same component as the floating widget). */
export default function ChatPage() {
  const { role } = useAuth();
  return (
    <AppShell role={role === "artisan" ? "artisan" : "consumer"}>
      <div className="p-0 lg:p-4">
        <AssistantPanel variant="page" />
      </div>
    </AppShell>
  );
}
