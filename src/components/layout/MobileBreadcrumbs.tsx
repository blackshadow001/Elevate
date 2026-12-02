"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const routeLabels: Record<string, string> = {
  practice: "Practice",
  codearena: "CodeArena",
  webforge: "WebForge",
  querymaster: "QueryMaster",
  bughunter: "BugHunter",
  cloudstudio: "CloudStudio",
  codekata: "CodeKata",
  "daily-challenge": "Daily Challenge",
  webkata: "WebKata",
  fixthecode: "Fix the Code",
  ide: "IDE",
  courses: "Courses",
  "learning-paths": "Learning Paths",
  "career-paths": "Career Paths",
  live: "Live Learning",
  "live-classes": "Live Classes",
  dashboard: "Dashboard",
  profile: "Profile",
  wishlist: "Wishlist",
  certificates: "Certificates",
  community: "Community",
  blog: "Blog",
  login: "Login",
  signup: "Sign Up",
  about: "About",
  contact: "Contact",
};

function labelFor(segment: string): string {
  let decoded = segment;
  try { decoded = decodeURIComponent(segment); } catch { /* Keep the URL segment as-is. */ }
  if (Object.hasOwn(routeLabels, decoded)) return routeLabels[decoded];
  if (/^[0-9a-f]{8}-[0-9a-f-]{8,}$/i.test(decoded) || /^\d+$/.test(decoded)) return "Details";
  return decoded.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function MobileBreadcrumbs() {
  const pathname = usePathname();
  const router = useRouter();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const parentHref = segments.length > 1 ? "/" + segments.slice(0, -1).join("/") : "/";

  function goBack() {
    if (window.history.length > 1) router.back();
    else router.push(parentHref);
  }

  return (
    <div className="border-t border-[#F1F5F9] bg-[#FFFDF9] md:hidden">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-1.5 sm:px-6">
        <button
          type="button"
          onClick={goBack}
          aria-label="Go to previous page"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#172033] hover:bg-orange-50 hover:text-[#D65B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D2A]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <nav aria-label="Current location" className="min-w-0 overflow-x-auto whitespace-nowrap text-xs font-semibold text-[#64748B]">
          <ol className="flex items-center gap-1.5">
            {segments.map((segment, index) => {
              const current = index === segments.length - 1;
              const href = "/" + segments.slice(0, index + 1).join("/");
              return (
                <li key={href} className="flex min-w-0 items-center gap-1.5">
                  {index > 0 && <span aria-hidden="true" className="text-[#94A3B8]">/</span>}
                  {current ? (
                    <span aria-current="page" className="max-w-[12rem] truncate text-[#172033]">{labelFor(segment)}</span>
                  ) : (
                    <Link href={href} className="hover:text-[#D65B28] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-[#E85D2A]">
                      {labelFor(segment)}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}
