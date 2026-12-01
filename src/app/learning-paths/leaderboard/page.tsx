"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  ExternalLink,
  Flame,
  GraduationCap,
  Medal,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

type Entry = {
  userId: string | null;
  rank: number;
  name: string;
  avatar: string | null;
  points: number;
  steps: number;
  streakDays: number;
  totalActiveDays: number;
  isYou: boolean;
};

type Board = {
  entries: Entry[];
  yours: Entry | null;
  totalLearners: number;
  showName: boolean;
};

type Path = { slug: string; title: string };

type LearnerProfile = {
  learner: {
    id: string;
    name: string;
    avatar: string | null;
    joinedAt: string;
    rank: number | null;
    points: number;
    stepsCompleted: number;
  };
  streak: {
    currentStreakDays: number;
    longestStreakDays: number;
    totalActiveDays: number;
    daysOnPlatform: number;
    lastActiveAt: string | null;
    recentActivityDays: { date: string; active: boolean }[];
  };
  enrolledCourses: {
    id: string;
    slug: string;
    title: string;
    category: string;
    level: string;
    status: string;
    progressPercent: number;
    enrolledAt: string;
    completedAt: string | null;
  }[];
  guidedPaths: {
    id: string;
    slug: string;
    title: string;
    totalSteps: number;
    completedSteps: number;
  }[];
  certifications: {
    id: string;
    title: string;
    kind: "course_certificate" | "guided_certificate" | "guided_completion";
    subtitle: string;
    issuedAt: string;
    verifyUrl: string;
  }[];
};

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "L";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso.slice(0, 10);
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function AvatarBadge({
  name,
  avatar,
  size = "md",
}: {
  name: string;
  avatar: string | null;
  size?: "md" | "lg";
}) {
  const dims = size === "lg" ? "h-14 w-14 text-lg" : "h-10 w-10 text-xs";
  if (avatar) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatar}
        alt=""
        className={`${dims} shrink-0 rounded-full border border-slate-200 object-cover`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${dims} inline-flex shrink-0 items-center justify-center rounded-full bg-[#172033] font-extrabold text-white`}
    >
      {initialsFor(name)}
    </span>
  );
}

export default function GuidedLeaderboardPage() {
  const [paths, setPaths] = useState<Path[]>([]);
  const [slug, setSlug] = useState("");
  const [board, setBoard] = useState<Board | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const profileTitleId = useId();

  const load = useCallback(async (selected: string) => {
    const response = await fetch(
      `/api/learning-paths/leaderboard${selected ? `?path=${encodeURIComponent(selected)}` : ""}`,
      { cache: "no-store" }
    );
    const body = await response.json();
    if (!response.ok) {
      throw new Error(body.error?.message || "Leaderboard could not be loaded.");
    }
    setBoard(body.data);
  }, []);

  useEffect(() => {
    const run = async () => {
      const initial = new URLSearchParams(window.location.search).get("path") || "";
      try {
        const response = await fetch("/api/learning-paths");
        const body = await response.json();
        setPaths(body.data || []);
        await load(initial);
        setSlug(initial);
      } catch (cause) {
        setError(
          cause instanceof Error ? cause.message : "Leaderboard could not be loaded."
        );
      }
    };
    void run();
  }, [load]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedUserId(null);
      setProfile(null);
      setProfileError("");
      setProfileLoading(false);
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without native <dialog closedby="any"> support (e.g., Safari).
    const supportsClosedBy = "closedBy" in HTMLDialogElement.prototype;
    let pressedOutside = false;
    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    if (!supportsClosedBy) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, []);

  async function openProfile(userId: string) {
    setSelectedUserId(userId);
    setProfile(null);
    setProfileError("");
    setProfileLoading(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    try {
      const response = await fetch(
        `/api/learning-paths/leaderboard/${encodeURIComponent(userId)}`,
        { cache: "no-store" }
      );
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.error?.message || "Learner details could not be loaded.");
      }
      setProfile(body.data as LearnerProfile);
    } catch (cause) {
      setProfileError(
        cause instanceof Error ? cause.message : "Learner details could not be loaded."
      );
    } finally {
      setProfileLoading(false);
    }
  }

  function closeProfile() {
    dialogRef.current?.close();
  }

  async function changePath(next: string) {
    setSlug(next);
    setError("");
    window.history.replaceState(
      null,
      "",
      next ? `?path=${encodeURIComponent(next)}` : window.location.pathname
    );
    try {
      await load(next);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Leaderboard could not be loaded."
      );
    }
  }

  async function changeVisibility(next: boolean) {
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/learning-paths/leaderboard", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ showName: next }),
      });
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.error?.message || "Your setting could not be saved.");
      }
      await load(slug);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Your setting could not be saved."
      );
    } finally {
      setSaving(false);
    }
  }

  const renderRow = (entry: Entry, isYoursCard = false) => {
    const clickable = !!entry.userId;
    const rowContent = (
      <>
        <span className="w-8 shrink-0 text-center text-sm font-black text-[#64748B]">
          {entry.rank <= 3 ? (
            <Medal
              className={`mx-auto h-5 w-5 ${
                entry.rank === 1
                  ? "text-amber-500"
                  : entry.rank === 2
                    ? "text-slate-400"
                    : "text-orange-600"
              }`}
              aria-label={`Rank ${entry.rank}`}
            />
          ) : (
            entry.rank
          )}
        </span>

        <AvatarBadge name={entry.name} avatar={entry.avatar} />

        <div className="min-w-0 flex-1 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate text-sm font-bold text-[#172033]">
              {entry.name}
            </span>
            {entry.isYou && (
              <span className="rounded-full bg-[#FF6B35]/15 px-2 py-0.5 text-[11px] font-bold text-[#D65B28]">
                You
              </span>
            )}
          </div>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#64748B]">
            {clickable ? (
              <>
                <span className="inline-flex items-center gap-1 font-medium text-[#475569]">
                  <Flame className="h-3.5 w-3.5 text-[#E85D2A]" />
                  {entry.streakDays > 0
                    ? `${entry.streakDays}-day streak`
                    : "No active streak"}
                </span>
                <span aria-hidden="true">·</span>
                <span>{entry.totalActiveDays} active days</span>
              </>
            ) : (
              <span>Private profile</span>
            )}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className="text-right text-xs text-[#64748B]">
            {entry.steps} steps
            <br />
            <strong className="text-sm text-[#172033]">{entry.points} pts</strong>
          </span>
          {clickable && (
            <ChevronRight
              className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#E85D2A]"
              aria-hidden="true"
            />
          )}
        </div>
      </>
    );

    const rowClasses = `group flex w-full items-center gap-3 border-b border-[#E5E7EB] px-5 py-4 last:border-0 ${
      entry.isYou || isYoursCard ? "bg-orange-50/80" : "bg-white"
    } ${
      clickable
        ? "text-left transition-colors hover:bg-orange-50/40"
        : ""
    }`;

    if (clickable) {
      return (
        <button
          key={`${entry.rank}-${entry.userId}`}
          type="button"
          onClick={() => void openProfile(entry.userId!)}
          className={rowClasses}
        >
          {rowContent}
        </button>
      );
    }

    return (
      <div key={`${entry.rank}-private`} className={rowClasses}>
        {rowContent}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8FA]">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 pb-24 sm:px-6">
        <Link
          href="/learning-paths"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#D65B28]"
        >
          <ArrowLeft className="h-4 w-4" />
          Guided paths
        </Link>

        <section className="mt-6 rounded-3xl bg-[#172033] p-6 text-white sm:p-9">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-white/10 p-3 text-[#FFB18F]">
              <Trophy className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFB18F]">
                Guided learning
              </p>
              <h1 className="mt-1 text-3xl font-black">Leaderboard</h1>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Earn points for completed lessons, practice, and checked answers.
                Click any learner to inspect their streak, enrolled courses, and
                certifications.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <label className="text-sm font-bold text-[#172033]">
            Learning path{" "}
            <select
              value={slug}
              onChange={(event) => void changePath(event.target.value)}
              className="mt-2 block w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 font-normal sm:min-w-64"
            >
              <option value="">All current paths</option>
              {paths.map((path) => (
                <option key={path.slug} value={path.slug}>
                  {path.title}
                </option>
              ))}
            </select>
          </label>

          {board?.entries.some((entry) => entry.isYou) || board?.yours ? (
            <label className="flex items-center gap-2 text-sm font-semibold text-[#334155]">
              <input
                type="checkbox"
                checked={board.showName}
                disabled={saving}
                onChange={(event) => void changeVisibility(event.target.checked)}
                className="h-4 w-4 accent-[#E85D2A]"
              />
              Show my name publicly
            </label>
          ) : (
            <p className="text-xs text-[#64748B]">
              Learner names and achievements update live as steps are completed.
            </p>
          )}
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <section
          className="mt-6 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white"
          aria-label="Learner rankings"
        >
          <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
            <div>
              <h2 className="text-lg font-black text-[#172033]">Top learners</h2>
              <p className="text-xs text-[#64748B]">
                Select a learner to view streak, enrollments, and certificates
              </p>
            </div>
            <span className="text-xs font-semibold text-[#64748B]">
              {board?.totalLearners || 0} learners
            </span>
          </div>

          {!board && <p className="p-6 text-sm text-[#64748B]">Loading rankings…</p>}
          {board?.entries.length === 0 && (
            <p className="p-6 text-sm text-[#64748B]">
              No completed steps yet. Be the first to learn.
            </p>
          )}

          {board?.entries.map((entry) => renderRow(entry))}
          {board?.yours && renderRow(board.yours, true)}
        </section>

        <p className="mt-4 text-xs leading-5 text-[#64748B]">
          Points: answer checks 10, labs 8, guided builds 5, other completed steps 2.
          Repeating a step does not add points.
        </p>
      </main>
      <Footer />

      <dialog
        ref={dialogRef}
        aria-labelledby={profileTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(94vw,44rem)] max-h-[88vh] overflow-y-auto rounded-3xl border border-[#E5E7EB] bg-white p-0 text-[#172033] shadow-2xl"
      >
        <div>
          <div className="flex items-start justify-between gap-4 bg-[#172033] p-6 text-white">
            <div className="flex min-w-0 items-center gap-4">
              <AvatarBadge
                name={profile?.learner.name || "Learner"}
                avatar={profile?.learner.avatar || null}
                size="lg"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFB18F]">
                  Learner profile
                </p>
                <h1
                  id={profileTitleId}
                  className="mt-0.5 truncate text-xl font-black sm:text-2xl"
                >
                  {profile?.learner.name ||
                    (profileLoading ? "Loading profile…" : "Learner")}
                </h1>
                {profile && (
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-300">
                    <span>Joined {formatDate(profile.learner.joinedAt)}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {profile.streak.daysOnPlatform}{" "}
                      {profile.streak.daysOnPlatform === 1 ? "day" : "days"} on
                      platform
                    </span>
                    {profile.learner.rank !== null && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-[#FFB18F]">
                          Rank #{profile.learner.rank}
                        </span>
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={closeProfile}
              aria-label="Close learner profile"
              className="rounded-xl bg-white/10 p-2 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-6 p-6">
            {profileLoading && selectedUserId && (
              <div className="space-y-4" aria-label="Loading learner details">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
                  <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
                  <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
                  <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
                </div>
                <div className="h-28 animate-pulse rounded-2xl bg-slate-100" />
              </div>
            )}

            {profileError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {profileError}
              </p>
            )}

            {profile && (
              <>
                <section aria-label="Platform usage and streak">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-2xl border border-orange-200/80 bg-orange-50/70 p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#D65B28]">
                        <Flame className="h-3.5 w-3.5" />
                        Current streak
                      </p>
                      <p className="mt-1.5 text-xl font-black text-[#172033]">
                        {profile.streak.currentStreakDays}{" "}
                        <span className="text-xs font-semibold text-[#64748B]">
                          {profile.streak.currentStreakDays === 1 ? "day" : "days"}
                        </span>
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#475569]">
                        <Zap className="h-3.5 w-3.5 text-[#E85D2A]" />
                        Longest streak
                      </p>
                      <p className="mt-1.5 text-xl font-black text-[#172033]">
                        {profile.streak.longestStreakDays}{" "}
                        <span className="text-xs font-semibold text-[#64748B]">
                          {profile.streak.longestStreakDays === 1 ? "day" : "days"}
                        </span>
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#475569]">
                        <Calendar className="h-3.5 w-3.5 text-[#172033]" />
                        Active days
                      </p>
                      <p className="mt-1.5 text-xl font-black text-[#172033]">
                        {profile.streak.totalActiveDays}{" "}
                        <span className="text-xs font-semibold text-[#64748B]">
                          logged
                        </span>
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#475569]">
                        <Trophy className="h-3.5 w-3.5 text-amber-500" />
                        Total score
                      </p>
                      <p className="mt-1.5 text-xl font-black text-[#172033]">
                        {profile.learner.points}{" "}
                        <span className="text-xs font-semibold text-[#64748B]">
                          pts ({profile.learner.stepsCompleted} steps)
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#172033]">
                        Last 14 days activity
                      </p>
                      <p className="flex items-center gap-1 text-xs text-[#64748B]">
                        <Clock className="h-3.5 w-3.5" />
                        Last active: {formatDate(profile.streak.lastActiveAt)}
                      </p>
                    </div>
                    <div
                      className="mt-2.5 grid grid-cols-7 gap-1.5 sm:grid-cols-14"
                      role="list"
                      aria-label="Recent 14 days platform activity"
                    >
                      {profile.streak.recentActivityDays.map((day) => (
                        <div
                          key={day.date}
                          role="listitem"
                          title={`${day.date}: ${day.active ? "Active" : "No activity"}`}
                          aria-label={`${day.date}: ${day.active ? "Active" : "No activity"}`}
                          className={`h-6 rounded-md ${
                            day.active
                              ? "bg-[#FF6B35]"
                              : "bg-slate-100 ring-1 ring-[#E5E7EB]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </section>

                <section aria-label="Enrolled courses and guided paths">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#172033]">
                      <BookOpen className="h-4 w-4 text-[#E85D2A]" />
                      Enrolled courses ({profile.enrolledCourses.length})
                    </h2>
                  </div>

                  {profile.enrolledCourses.length > 0 ? (
                    <div className="mt-3 space-y-2.5">
                      {profile.enrolledCourses.map((course) => (
                        <Link
                          key={course.id}
                          href={`/courses/${course.slug}`}
                          onClick={closeProfile}
                          className="block rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#FF6B35]/50 hover:bg-orange-50/30"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold text-[#172033]">
                                {course.title}
                              </p>
                              <p className="mt-0.5 text-xs text-[#64748B]">
                                {course.category} · {course.level} · Enrolled{" "}
                                {formatDate(course.enrolledAt)}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                course.status === "completed"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-white text-[#475569] ring-1 ring-[#E5E7EB]"
                              }`}
                            >
                              {course.status === "completed"
                                ? "Completed"
                                : `${course.progressPercent}%`}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 text-xs text-[#64748B]">
                      No catalog courses enrolled yet.
                    </p>
                  )}

                  {profile.guidedPaths.length > 0 && (
                    <div className="mt-4">
                      <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                        <GraduationCap className="h-3.5 w-3.5 text-[#E85D2A]" />
                        Guided learning paths ({profile.guidedPaths.length})
                      </h3>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {profile.guidedPaths.map((gp) => (
                          <Link
                            key={gp.id}
                            href={`/learning-paths/${gp.slug}`}
                            onClick={closeProfile}
                            className="rounded-xl border border-[#E5E7EB] bg-white p-3 transition-colors hover:border-[#FF6B35]/50"
                          >
                            <p className="truncate text-xs font-bold text-[#172033]">
                              {gp.title}
                            </p>
                            <p className="mt-1 text-[11px] text-[#64748B]">
                              {gp.completedSteps} of {gp.totalSteps} steps completed
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </section>

                <section aria-label="Certifications received">
                  <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#172033]">
                    <Award className="h-4 w-4 text-emerald-600" />
                    Certifications received ({profile.certifications.length})
                  </h2>

                  {profile.certifications.length > 0 ? (
                    <div className="mt-3 space-y-2.5">
                      {profile.certifications.map((cert) => (
                        <div
                          key={`${cert.kind}-${cert.id}`}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#172033]">
                              {cert.title}
                            </p>
                            <p className="mt-0.5 text-xs text-emerald-900/80">
                              {cert.subtitle} · Issued {formatDate(cert.issuedAt)}
                            </p>
                          </div>
                          <Link
                            href={cert.verifyUrl}
                            onClick={closeProfile}
                            className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50"
                          >
                            Verify
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 text-xs text-[#64748B]">
                      No certifications earned yet.
                    </p>
                  )}
                </section>
              </>
            )}

            <div className="flex justify-end border-t border-[#E5E7EB] pt-4">
              <button
                type="button"
                onClick={closeProfile}
                className="rounded-xl bg-[#172033] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0F172A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
