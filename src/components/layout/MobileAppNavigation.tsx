"use client";

import Link from "next/link";
import { BookOpen, Code2, GraduationCap, House, UserRound } from "lucide-react";

type MobileAppNavigationProps = {
  pathname: string;
  isAuthenticated: boolean;
  onNavigate: () => void;
};

export function MobileAppNavigation({ pathname, isAuthenticated, onNavigate }: MobileAppNavigationProps) {
  const items = [
    { label: "Home", href: "/", icon: House, active: pathname === "/" },
    { label: "Courses", href: "/courses", icon: BookOpen, active: pathname.startsWith("/courses") || pathname.startsWith("/learn/") },
    { label: "Practice", href: "/practice", icon: Code2, active: pathname.startsWith("/practice") },
    { label: "Paths", href: "/learning-paths", icon: GraduationCap, active: pathname.startsWith("/learning-paths") },
    { label: "Account", href: isAuthenticated ? "/profile" : "/login", icon: UserRound, active: ["/profile", "/dashboard", "/login", "/signup"].some((route) => pathname === route || pathname.startsWith(`${route}/`)) },
  ];

  return (
    <nav id="mobile-app-navigation" aria-label="Mobile app navigation" className="fixed inset-x-0 bottom-0 z-[45] border-t border-slate-200 bg-white/95 shadow-[0_-8px_30px_rgba(23,32,51,0.08)] backdrop-blur-xl md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      <ul className="mx-auto grid h-[4.25rem] max-w-xl grid-cols-5 items-stretch px-1">
        {items.map(({ label, href, icon: Icon, active }) => (
          <li key={label} className="min-w-0">
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex h-full min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-semibold transition-colors focus-visible:outline-offset-[-3px] ${active ? "text-[#D65B28]" : "text-slate-500 hover:bg-orange-50 hover:text-[#172033]"}`}
            >
              <span className={`flex h-8 w-11 items-center justify-center rounded-xl ${active ? "bg-orange-50" : ""}`}><Icon className="h-5 w-5" aria-hidden="true" strokeWidth={active ? 2.5 : 2} /></span>
              <span className="truncate">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
