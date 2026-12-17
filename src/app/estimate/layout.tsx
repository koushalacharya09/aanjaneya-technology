import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Software Cost Estimator India | Aanjaneya Technology",
  description:
    "Indicative INR and USD ranges from a published rate table. Not a quote. Fixed scope, dedicated team, retainer.",
  path: "/estimate",
});

export default function EstimateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
