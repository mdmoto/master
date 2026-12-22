import { AppShell, TopBar } from "@/components/layout";
import { DashboardClient } from "./dashboard-client";

export const metadata = {
  title: "Simulation Workspace — Thailand Digital Market Twin",
};

export default function DashboardPage() {
  return (
    <AppShell>
      <TopBar titleKey="dashboard" showNewExperimentButton />
      <DashboardClient />
    </AppShell>
  );
}
