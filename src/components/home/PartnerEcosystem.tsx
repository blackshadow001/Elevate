import Link from "next/link";
import { ArrowUpRight, Wind } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const learningPlatforms = ["GitHub", "AWS", "Figma"];

type PartnerItem = {
  id: string;
  name: string;
  role: string;
  description: string;
  href: string;
  domain: string;
  logo?: { src: string; alt: string };
  delay: number;
};

const partners: PartnerItem[] = [
  {
    id: "woc",
    name: "WOC Community",
    role: "Community partner",
    description:
      "Connects learners with student communities, practical workshops, campus events, and career exploration.",
    href: "https://thewoc.org/",
    domain: "thewoc.org",
    delay: 0,
  },
  {
    id: "linkq-global",
    name: "LinkQ Global",
    role: "Consulting partner",
    description:
      "Global partnership consulting helping teams build business cases, readiness, and cross-border alliances.",
    href: "https://www.linkqglobal.com/",
    domain: "linkqglobal.com",
    logo: {
      src: "/partners/linkq-global.svg",
      alt: "LinkQ Global Consulting logo",
    },
    delay: 0.06,
  },
  {
    id: "gentize",
    name: "Gentize Innovations",
    role: "Technology partner",
    description:
      "Engineering studio delivering accessibility programs, digital publishing systems, and applied LLM solutions.",
    href: "https://www.gentizeinnovations.com/",
    domain: "gentizeinnovations.com",
    logo: {
      src: "/partners/gentize-innovations.png",
      alt: "Gentize Innovations logo",
    },
    delay: 0.12,
  },
];

export function PartnerEcosystem() {
  return (
    <section
      aria-labelledby="partner-title"
      className="bg-[#F7F8FB] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FF6B35]">
                Community connection
              </p>
              <h2
                id="partner-title"
                className="text-3xl font-extrabold tracking-tight text-[#172033] sm:text-4xl"
              >
                Learn with a wider community
              </h2>
              <p className="mt-3 max-w-2xl text-base text-[#64748B]">
                Meet our ecosystem partners and explore the industry platforms
                integrated into Elevate&apos;s hands-on learning tracks.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#D65B28] transition-colors hover:text-[#172033] hover:underline"
            >
              Partner with Elevate
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {partners.map((partner) => (
            <Reveal key={partner.id} direction="up" delay={partner.delay} className="h-full">
              <a
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xs transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#FF6B35]/40 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
              >
                <article className="flex h-full flex-col">
                  <div className="flex h-16 items-center justify-between gap-4 rounded-xl border border-[#F1F5F9] bg-[#FFFDF9] px-4">
                    {partner.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={partner.logo.src}
                        alt={partner.logo.alt}
                        className="h-9 w-auto max-w-[175px] object-contain object-left"
                      />
                    ) : (
                      <div className="flex items-center gap-2.5 text-[#172033]">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E9] text-[#F05A28]">
                          <Wind aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span className="flex flex-col leading-none">
                          <span className="text-base font-black tracking-tight text-[#172033]">
                            WOC
                          </span>
                          <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                            Wind of Change
                          </span>
                        </span>
                      </div>
                    )}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E85D2A] motion-reduce:transform-none"
                    />
                  </div>

                  <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-[#D65B28]">
                    {partner.role}
                  </p>
                  <h3 className="mt-1.5 text-xl font-extrabold text-[#172033]">
                    {partner.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {partner.description}
                  </p>

                  <footer className="mt-auto flex items-center justify-between border-t border-[#F1F5F9] pt-4 text-xs font-semibold text-[#64748B] group-hover:text-[#D65B28]">
                    <span>{partner.domain}</span>
                    <span>Visit site →</span>
                  </footer>
                </article>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={0.14}>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#D65B28]">
                Platforms covered in learning
              </p>
              <p className="mt-1 text-sm font-bold text-[#172033]">
                Practice with familiar tools
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Platform names describe course topics; they do not imply
                sponsorship or partnership.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {learningPlatforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-xl border border-[#E5E7EB] bg-[#FFFDF9] px-4 py-2 text-sm font-bold text-[#172033]"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
