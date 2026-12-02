import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daily Coding Challenge",
  description: "Solve today's coding problem and check your answer against test cases.",
  alternates: { canonical: "https://elevate.courses/practice/daily-challenge" },
};

export default function DailyChallengeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
