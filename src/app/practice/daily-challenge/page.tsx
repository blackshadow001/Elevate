import { Suspense } from "react";
import { connection } from "next/server";
import { DailyChallengeClient } from "./DailyChallengeClient";

async function Today() {
  await connection();
  const day = new Date().toISOString().slice(0, 10);
  return <DailyChallengeClient day={day} />;
}

export default function DailyChallengePage() {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-slate-600">Loading today&apos;s challenge…</p>}>
      <Today />
    </Suspense>
  );
}
