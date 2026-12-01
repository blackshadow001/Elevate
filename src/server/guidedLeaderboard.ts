import "server-only";
import { ApiError } from "@/server/api";
import { getDb } from "@/server/db";
import type { SessionUser } from "@/server/auth";

type RankRow = {
  user_id: string;
  name: string;
  avatar: string | null;
  show_name: number;
  points: number;
  steps: number;
  rank: number;
};

type StreakStats = {
  currentStreakDays: number;
  longestStreakDays: number;
  totalActiveDays: number;
  daysOnPlatform: number;
  lastActiveAt: string | null;
  recentActivityDays: { date: string; active: boolean }[];
};

const DAY_MS = 86_400_000;

function utcDayIndex(isoDate: string): number {
  return Math.floor(Date.parse(`${isoDate}T00:00:00Z`) / DAY_MS);
}

function formatUtcDay(dayIndex: number): string {
  return new Date(dayIndex * DAY_MS).toISOString().slice(0, 10);
}

function computeLearnerActivityStats(userId: string, createdAt: string): StreakStats {
  const db = getDb();
  const dayRows = db
    .prepare(
      `SELECT DISTINCT day FROM (
        SELECT substr(updated_at, 1, 10) AS day FROM guided_step_progress WHERE user_id = ?
        UNION ALL
        SELECT substr(attempted_at, 1, 10) AS day FROM guided_exam_attempts WHERE user_id = ?
        UNION ALL
        SELECT substr(submitted_at, 1, 10) AS day FROM guided_project_submissions WHERE user_id = ?
        UNION ALL
        SELECT substr(updated_at, 1, 10) AS day FROM lesson_progress WHERE user_id = ?
        UNION ALL
        SELECT substr(created_at, 1, 10) AS day FROM lesson_activity_submissions WHERE user_id = ?
        UNION ALL
        SELECT substr(enrolled_at, 1, 10) AS day FROM enrollments WHERE user_id = ?
        UNION ALL
        SELECT substr(joined_at, 1, 10) AS day FROM live_participants WHERE user_id = ?
        UNION ALL
        SELECT substr(created_at, 1, 10) AS day FROM sessions WHERE user_id = ?
      )
      WHERE day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
      ORDER BY day DESC`
    )
    .all(userId, userId, userId, userId, userId, userId, userId, userId) as { day: string }[];

  const lastRow = db
    .prepare(
      `SELECT MAX(ts) AS last_ts FROM (
        SELECT updated_at AS ts FROM guided_step_progress WHERE user_id = ?
        UNION ALL
        SELECT attempted_at AS ts FROM guided_exam_attempts WHERE user_id = ?
        UNION ALL
        SELECT submitted_at AS ts FROM guided_project_submissions WHERE user_id = ?
        UNION ALL
        SELECT updated_at AS ts FROM lesson_progress WHERE user_id = ?
        UNION ALL
        SELECT created_at AS ts FROM lesson_activity_submissions WHERE user_id = ?
        UNION ALL
        SELECT enrolled_at AS ts FROM enrollments WHERE user_id = ?
        UNION ALL
        SELECT joined_at AS ts FROM live_participants WHERE user_id = ?
        UNION ALL
        SELECT created_at AS ts FROM sessions WHERE user_id = ?
      )`
    )
    .get(userId, userId, userId, userId, userId, userId, userId, userId) as { last_ts: string | null } | undefined;

  const todayIdx = Math.floor(Date.now() / DAY_MS);
  const createdDay = createdAt.slice(0, 10);
  const createdIdx = /^\d{4}-\d{2}-\d{2}$/.test(createdDay) ? utcDayIndex(createdDay) : todayIdx;
  const daysOnPlatform = Math.max(1, todayIdx - createdIdx + 1);

  const dayIndices = dayRows.map((row) => utcDayIndex(row.day));
  const activeSet = new Set(dayIndices);

  let currentStreakDays = 0;
  if (dayIndices.length > 0 && (dayIndices[0] === todayIdx || dayIndices[0] === todayIdx - 1)) {
    currentStreakDays = 1;
    for (let i = 1; i < dayIndices.length; i += 1) {
      if (dayIndices[i] === dayIndices[i - 1] - 1) {
        currentStreakDays += 1;
      } else {
        break;
      }
    }
  }

  let longestStreakDays = dayIndices.length > 0 ? 1 : 0;
  let running = 1;
  for (let i = 1; i < dayIndices.length; i += 1) {
    if (dayIndices[i] === dayIndices[i - 1] - 1) {
      running += 1;
      if (running > longestStreakDays) longestStreakDays = running;
    } else {
      running = 1;
    }
  }

  const recentActivityDays: { date: string; active: boolean }[] = [];
  for (let offset = 13; offset >= 0; offset -= 1) {
    const idx = todayIdx - offset;
    recentActivityDays.push({
      date: formatUtcDay(idx),
      active: activeSet.has(idx),
    });
  }

  return {
    currentStreakDays,
    longestStreakDays,
    totalActiveDays: dayIndices.length,
    daysOnPlatform,
    lastActiveAt: lastRow?.last_ts || null,
    recentActivityDays,
  };
}

export function guidedLeaderboard(slug: string | null, user: SessionUser | null) {
  const db = getDb();
  if (slug && !db.prepare("SELECT 1 FROM guided_paths WHERE slug=? AND status='published'").get(slug)) {
    throw new ApiError(404, "PATH_NOT_FOUND", "Learning path not found.");
  }

  // One progress row per learner and step makes scores resistant to repeated submissions.
  const rows = db
    .prepare(
      `WITH scores AS (
        SELECT u.id AS user_id, u.name, u.avatar, u.created_at, COALESCE(pref.show_name, 1) AS show_name,
          COUNT(*) AS steps,
          SUM(CASE
            WHEN s.block_type IN ('quiz','first_check') THEN 10
            WHEN s.block_type='lab' THEN 8
            WHEN s.block_type IN ('workshop','first_build') THEN 5
            ELSE 2 END) AS points
        FROM guided_step_progress progress
        JOIN guided_steps s ON s.id=progress.step_id
        JOIN guided_paths p ON p.id=s.path_id
        JOIN users u ON u.id=progress.user_id
        LEFT JOIN guided_leaderboard_preferences pref ON pref.user_id=u.id
        WHERE progress.passed=1 AND p.status='published' AND u.status='active' AND u.role='learner'
          AND (? IS NULL OR p.slug=?)
        GROUP BY u.id
      )
      SELECT *, ROW_NUMBER() OVER (ORDER BY points DESC, steps DESC, user_id ASC) AS rank
      FROM scores ORDER BY rank`
    )
    .all(slug, slug) as (RankRow & { created_at: string })[];

  const present = (row: RankRow & { created_at: string }) => {
    const isSelf = row.user_id === user?.id;
    const isVisible = row.show_name === 1 || isSelf;
    const stats = isVisible ? computeLearnerActivityStats(row.user_id, row.created_at) : null;
    return {
      userId: isVisible ? row.user_id : null,
      rank: row.rank,
      name: isVisible ? row.name : `Learner ${row.rank}`,
      avatar: isVisible ? row.avatar : null,
      points: row.points,
      steps: row.steps,
      streakDays: stats?.currentStreakDays ?? 0,
      totalActiveDays: stats?.totalActiveDays ?? 0,
      isYou: isSelf,
      optedIn: isSelf ? row.show_name === 1 : undefined,
    };
  };

  const own = user ? rows.find((row) => row.user_id === user.id) : undefined;
  const preference = user
    ? (db.prepare("SELECT show_name FROM guided_leaderboard_preferences WHERE user_id=?").get(user.id) as
        | { show_name: number }
        | undefined)
    : undefined;

  return {
    entries: rows.slice(0, 20).map(present),
    yours: own && own.rank > 20 ? present(own) : null,
    totalLearners: rows.length,
    showName: preference ? preference.show_name === 1 : true,
  };
}

export function guidedLeaderboardProfile(targetUserId: string, viewer: SessionUser | null) {
  const db = getDb();
  const target = db
    .prepare(
      `SELECT u.id, u.name, u.avatar, u.created_at, COALESCE(pref.show_name, 1) AS show_name
       FROM users u
       LEFT JOIN guided_leaderboard_preferences pref ON pref.user_id = u.id
       WHERE u.id = ? AND u.status = 'active' AND u.role = 'learner'`
    )
    .get(targetUserId) as
    | { id: string; name: string; avatar: string | null; created_at: string; show_name: number }
    | undefined;

  if (!target) {
    throw new ApiError(404, "LEARNER_NOT_FOUND", "Learner profile not found.");
  }

  const canView = target.show_name === 1 || viewer?.id === target.id || viewer?.role === "admin";
  if (!canView) {
    throw new ApiError(403, "PROFILE_PRIVATE", "This learner keeps their profile private.");
  }

  const rankRows = db
    .prepare(
      `WITH scores AS (
        SELECT u.id AS user_id,
          COUNT(*) AS steps,
          SUM(CASE
            WHEN s.block_type IN ('quiz','first_check') THEN 10
            WHEN s.block_type='lab' THEN 8
            WHEN s.block_type IN ('workshop','first_build') THEN 5
            ELSE 2 END) AS points
        FROM guided_step_progress progress
        JOIN guided_steps s ON s.id=progress.step_id
        JOIN guided_paths p ON p.id=s.path_id
        JOIN users u ON u.id=progress.user_id
        WHERE progress.passed=1 AND p.status='published' AND u.status='active' AND u.role='learner'
        GROUP BY u.id
      ),
      ranked AS (
        SELECT *, ROW_NUMBER() OVER (ORDER BY points DESC, steps DESC, user_id ASC) AS rank FROM scores
      )
      SELECT rank, points, steps FROM ranked WHERE user_id = ?`
    )
    .get(target.id) as { rank: number; points: number; steps: number } | undefined;

  const streak = computeLearnerActivityStats(target.id, target.created_at);

  const enrolledCourses = db
    .prepare(
      `SELECT c.id, c.slug, c.title, c.category, c.level, e.status, e.progress_percent, e.enrolled_at, e.completed_at
       FROM enrollments e
       JOIN courses c ON c.id = e.course_id
       WHERE e.user_id = ? AND e.status IN ('active', 'completed') AND c.status = 'published'
       ORDER BY e.enrolled_at DESC`
    )
    .all(target.id) as {
    id: string;
    slug: string;
    title: string;
    category: string;
    level: string;
    status: string;
    progress_percent: number;
    enrolled_at: string;
    completed_at: string | null;
  }[];

  const guidedPaths = db
    .prepare(
      `SELECT p.id, p.slug, p.title,
        (SELECT COUNT(*) FROM guided_steps gs WHERE gs.path_id = p.id) AS totalSteps,
        COUNT(DISTINCT CASE WHEN sp.passed = 1 THEN sp.step_id END) AS completedSteps
       FROM guided_paths p
       JOIN guided_steps s ON s.path_id = p.id
       JOIN guided_step_progress sp ON sp.step_id = s.id AND sp.user_id = ? AND sp.passed = 1
       WHERE p.status = 'published'
       GROUP BY p.id
       ORDER BY completedSteps DESC, p.created_at ASC`
    )
    .all(target.id) as {
    id: string;
    slug: string;
    title: string;
    totalSteps: number;
    completedSteps: number;
  }[];

  const courseCertificates = db
    .prepare(
      `SELECT cert.id, cert.certificate_number, cert.verification_id, cert.issued_at, c.title
       FROM certificates cert
       JOIN courses c ON c.id = cert.course_id
       WHERE cert.user_id = ? AND cert.verification_status = 'valid'
       ORDER BY cert.issued_at DESC`
    )
    .all(target.id) as {
    id: string;
    certificate_number: string;
    verification_id: string;
    issued_at: string;
    title: string;
  }[];

  const guidedCertificates = db
    .prepare(
      `SELECT gc.id, gc.path_id, gc.issued_at, p.title, e.score, e.total
       FROM guided_certificates gc
       JOIN guided_paths p ON p.id = gc.path_id
       JOIN guided_exam_attempts e ON e.id = gc.exam_attempt_id
       WHERE gc.user_id = ?
       ORDER BY gc.issued_at DESC`
    )
    .all(target.id) as {
    id: string;
    path_id: string;
    issued_at: string;
    title: string;
    score: number;
    total: number;
  }[];

  const certifiedPathIds = new Set(guidedCertificates.map((c) => c.path_id));
  const guidedCompletions = db
    .prepare(
      `SELECT gpc.id, gpc.path_id, gpc.issued_at, p.title
       FROM guided_path_completions gpc
       JOIN guided_paths p ON p.id = gpc.path_id
       WHERE gpc.user_id = ?
       ORDER BY gpc.issued_at DESC`
    )
    .all(target.id) as { id: string; path_id: string; issued_at: string; title: string }[];

  const certifications = [
    ...courseCertificates.map((c) => ({
      id: c.id,
      title: c.title,
      kind: "course_certificate" as const,
      subtitle: `Certificate #${c.certificate_number}`,
      issuedAt: c.issued_at,
      verifyUrl: `/certificates/verify/${c.verification_id}`,
    })),
    ...guidedCertificates.map((c) => ({
      id: c.id,
      title: c.title,
      kind: "guided_certificate" as const,
      subtitle: `Assessed path certificate · ${c.score}/${c.total}`,
      issuedAt: c.issued_at,
      verifyUrl: `/learning-paths/verify/${c.id}`,
    })),
    ...guidedCompletions
      .filter((c) => !certifiedPathIds.has(c.path_id))
      .map((c) => ({
        id: c.id,
        title: c.title,
        kind: "guided_completion" as const,
        subtitle: "Guided learning path completion",
        issuedAt: c.issued_at,
        verifyUrl: `/learning-paths/verify/${c.id}`,
      })),
  ].sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));

  return {
    learner: {
      id: target.id,
      name: target.name,
      avatar: target.avatar,
      joinedAt: target.created_at,
      rank: rankRows?.rank ?? null,
      points: rankRows?.points ?? 0,
      stepsCompleted: rankRows?.steps ?? 0,
    },
    streak,
    enrolledCourses: enrolledCourses.map((c) => ({
      id: c.id,
      slug: c.slug,
      title: c.title,
      category: c.category,
      level: c.level,
      status: c.status,
      progressPercent: Number(c.progress_percent),
      enrolledAt: c.enrolled_at,
      completedAt: c.completed_at,
    })),
    guidedPaths: guidedPaths.map((gp) => ({
      id: gp.id,
      slug: gp.slug,
      title: gp.title,
      totalSteps: Number(gp.totalSteps),
      completedSteps: Number(gp.completedSteps),
    })),
    certifications,
  };
}

export function updateGuidedLeaderboardPreference(user: SessionUser, showName: boolean) {
  if (user.role !== "learner") {
    throw new ApiError(403, "FORBIDDEN", "Only learner accounts can join the leaderboard.");
  }
  getDb()
    .prepare(
      `INSERT INTO guided_leaderboard_preferences(user_id, show_name) VALUES(?, ?)
       ON CONFLICT(user_id) DO UPDATE SET show_name = excluded.show_name`
    )
    .run(user.id, showName ? 1 : 0);
  return { showName };
}
