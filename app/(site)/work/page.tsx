import type { Metadata } from "next";
import { WorkGrid } from "@/components/landing/WorkGrid";

export const metadata: Metadata = {
  title: "Work — Insightfull Creative Company",
};

export default function WorkPage() {
  return <WorkGrid featuredOnly={false} heading="Work" />;
}
