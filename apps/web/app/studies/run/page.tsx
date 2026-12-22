import { Suspense } from "react";
import { AppShell, TopBar } from "@/components/layout";
import { RunQueryClient } from "./query-client";

export const metadata = {
  title: "Simulation Execution — Thailand Digital Market Twin",
};

export default function RunPage() {
  return (
    <AppShell>
      <TopBar titleKey="run" />
      <Suspense
        fallback={
          <div className="p-8 text-xs text-neutral-400">
            Initializing execution monitor…
          </div>
        }
      >
        <RunQueryClient />
      </Suspense>
    </AppShell>
  );
}
