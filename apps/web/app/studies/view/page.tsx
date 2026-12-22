import { Suspense } from "react";
import { AppShell, TopBar } from "@/components/layout";
import { Card } from "@/components/ui";
import { StudyViewClient } from "./view-client";

export const metadata = {
  title: "Experiment Specification — Thailand Digital Market Twin",
};

export default function StudyViewPage() {
  return (
    <AppShell>
      <TopBar titleKey="studyView" />
      <Suspense
        fallback={
          <div className="p-8">
            <Card>Loading experiment specification…</Card>
          </div>
        }
      >
        <StudyViewClient />
      </Suspense>
    </AppShell>
  );
}
