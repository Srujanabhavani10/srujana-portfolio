"use client";

import Experience from "@/components/Experience";
import { ExperienceProvider } from "@/providers/ExperienceProvider";

export default function Home() {
  return (
    <ExperienceProvider>
      <Experience />
    </ExperienceProvider>
  );
}
