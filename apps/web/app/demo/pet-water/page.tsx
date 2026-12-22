import { AppShell } from "@/components/layout";
import { PetWaterDemoHeader } from "./demo-header";
import { ReportClient } from "@/app/studies/[id]/report/report-client";

export const metadata = {
  title: "Baseline Case Study: Smart Pet Water Fountain — Thailand Digital Market Twin",
  description:
    "Reference Multinomial Logit (MNL) and Thailand NSO synthetic cohort benchmark report (N = 10,000).",
};

export default function PetWaterDemoPage() {
  return (
    <AppShell>
      <PetWaterDemoHeader />
      <ReportClient publicReportUrl="/demo/pet-water-standard-v1.json" />
    </AppShell>
  );
}
