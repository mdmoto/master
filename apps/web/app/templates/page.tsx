import { AppShell, TopBar } from "@/components/layout";
import { TemplatesClient } from "./templates-client";

export const metadata = {
  title: "Experimental Scenario Presets — Thailand Digital Market Twin",
};

export default function TemplatesPage() {
  return (
    <AppShell>
      <TopBar titleKey="templates" />
      <TemplatesClient />
    </AppShell>
  );
}
