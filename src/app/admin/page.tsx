import type { Metadata } from "next";
import { AdminReview } from "@/components/AdminReview";

export const metadata: Metadata = { title: "KOC Trivia – Review", robots: { index: false } };

export default function Page() {
  return <AdminReview />;
}
