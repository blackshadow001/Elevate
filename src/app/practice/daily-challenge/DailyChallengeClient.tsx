"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, CirclePlay, RotateCcw } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CODEKATA_PROBLEMS } from "@/data/practiceData";
import { evaluateChallengeCode, type EvaluationOutcome } from "@/lib/codeEvaluator";

const starterCode: Record<string, string> = {
  "two-sum": "function twoSum(nums, target) {\n  // Write your solution here\n}",
  "valid-palindrome": "function isPalindrome(s) {\n  // Write your solution here\n}",
  "valid-parentheses": "function isValid(s) {\n  // Write your solution here\n}",
  "maximum-subarray": "function maxSubArray(nums) {\n  // Write your solution here\n}",
};

export function DailyChallengeClient({ day }: { day: string }) {
  const problem = CODEKATA_PROBLEMS[Math.floor(Date.parse(day) / 86_400_000) % CODEKATA_PROBLEMS.length];
  const [code, setCode] = useState(() => starterCode[problem.slug]);
  const [outcome, setOutcome] = useState<EvaluationOutcome | null>(null);
  const [completed, setCompleted] = useState(false);

  function runTests() {
    const functionName = problem.starterCode.javascript.match(/function\s+(\w+)/)?.[1];
    if (!functionName) return;
    const tests = problem.testCases.map((testCase, index) => ({
      id: index,
      input: testCase.input.map((value) => JSON.stringify(value)).join(", "),
      expectedOutput: JSON.stringify(testCase.expected),
    }));
    const result = evaluateChallengeCode(code, "javascript", functionName, tests);
    setOutcome(result);
    if (result.allPassed) {
      setCompleted(true);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D65B28]">Practice · Daily Challenge</p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#172033]">Daily Coding Challenge</h1>
            <p className="mt-2 text-sm text-slate-600">One problem each day, rotating through {CODEKATA_PROBLEMS.length} coding problems. The next problem arrives at 00:00 UTC.</p>
          </div>
          <Link href="/practice" className="text-sm font-semibold text-[#D65B28] hover:underline">All practice tracks</Link>
        </div>
        {(
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="problem-title">
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-orange-50 px-3 py-1 text-[#B7461D]">{day}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{problem.difficulty}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{problem.category}</span>
                {completed && <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-green-700"><CheckCircle2 className="h-3.5 w-3.5" /> Completed today</span>}
              </div>
              <h2 id="problem-title" className="text-2xl font-bold text-[#172033]">{problem.title}</h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-700">{problem.description}</p>
              <h3 className="mt-7 font-bold text-[#172033]">Examples</h3>
              <div className="mt-3 space-y-3">
                {problem.examples.map((example, index) => (
                  <div key={index} className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                    <p><strong>Input:</strong> {example.input}</p>
                    <p className="mt-1"><strong>Output:</strong> {example.output}</p>
                    {example.explanation && <p className="mt-1">{example.explanation}</p>}
                  </div>
                ))}
              </div>
              <h3 className="mt-7 font-bold text-[#172033]">Constraints</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{problem.constraints.map((constraint) => <li key={constraint}>{constraint}</li>)}</ul>
            </section>
            <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="editor-title">
              <div className="flex items-center justify-between gap-3">
                <h2 id="editor-title" className="text-lg font-bold text-[#172033]">Your solution · JavaScript</h2>
                <button type="button" onClick={() => { setCode(starterCode[problem.slug]); setOutcome(null); }} className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#D65B28]"><RotateCcw className="h-3.5 w-3.5" /> Reset</button>
              </div>
              <label htmlFor="daily-code" className="sr-only">JavaScript solution</label>
              <textarea id="daily-code" spellCheck={false} value={code} onChange={(event) => { setCode(event.target.value); setOutcome(null); }} className="mt-4 h-72 w-full resize-y rounded-xl bg-[#101827] p-4 font-mono text-sm leading-6 text-slate-100 outline-none focus-visible:ring-2 focus-visible:ring-orange-500" />
              <button type="button" onClick={runTests} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#E85D2A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C84C20]"><CirclePlay className="h-4 w-4" /> Run test cases</button>
              {outcome && (
                <div className="mt-6" role="status" aria-live="polite">
                  <h3 className={`font-bold ${outcome.allPassed ? "text-green-700" : "text-[#B7461D]"}`}>{outcome.allPassed ? "All test cases passed" : `${outcome.passedCount} of ${outcome.totalCount} test cases passed`}</h3>
                  <ul className="mt-3 space-y-2">
                    {outcome.results.map((result, index) => (
                      <li key={index} className="rounded-lg border border-slate-200 p-3 text-xs text-slate-700">
                        <strong className={result.status === "passed" ? "text-green-700" : "text-red-700"}>Test {index + 1}: {result.status}</strong>
                        <span className="ml-2">{problem.testCases[index].label}</span>
                        {result.status !== "passed" && <p className="mt-1 break-words">Expected {result.expectedOutput}; got {result.errorMessage || result.actualOutput || "no output"}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="mt-6 text-xs text-slate-500">Your result stays visible while this page is open.</p>
            </section>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
