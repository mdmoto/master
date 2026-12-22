import { AppShell, TopBar } from "@/components/layout";
import { StudiesClient } from "./studies-client";

export const metadata = {
  title: "Experiment Registry — Thailand Digital Market Twin",
};

export default function StudiesPage() {
  return (
    <AppShell>
      <TopBar titleKey="studies" showNewExperimentButton />
      <StudiesClient />
    </AppShell>
  );
}
