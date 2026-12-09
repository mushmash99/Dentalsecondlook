import type { Metadata } from "next";
import { SampleCase } from "@/components/sample-case";

export const metadata: Metadata = {
  title: "Sample report",
  description:
    "An illustrative written review by Dr. Dan Streitz of a public-domain panoramic radiograph. Sample report, not a real patient.",
  alternates: { canonical: "/sample" },
};

export default function SamplePage() {
  return (
    <main id="content" className="mx-auto max-w-3xl px-5 py-12 md:py-16">
      <SampleCase />
    </main>
  );
}
