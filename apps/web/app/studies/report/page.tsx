import { Suspense } from "react";
import { AppShell, TopBar } from "@/components/layout";
import { ReportQueryClient } from "./query-client";

export const metadata = {
  title: "Simulation Report — Thailand Digital Market Twin",
};

export default function ReportPage() {
  return (
    <AppShell>
      <TopBar titleKey="report" />
      <Suspense
        fallback={
          <div className="p-8 text-xs text-neutral-400">
            Loading simulation report…
          </div>
        }
      >
        <ReportQueryClient />
      </Suspense>
    </AppShell>
  );
}
