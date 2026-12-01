import Link from "next/link";
import { ArrowUpRight, Handshake } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const learningPlatforms = ["GitHub", "AWS", "Figma"];

export function PartnerEcosystem() {
  return (
    <section aria-labelledby="partner-title" className="bg-[#F7F8FB] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FF6B35]">Community connection</p>
          <h2 id="partner-title" className="text-3xl font-extrabold tracking-tight text-[#172033] sm:text-4xl">
            Learn with a wider community
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#64748B]">
            Meet the community connected with Elevate and explore the platforms used in our learning activities.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <Reveal direction="up" className="h-full">
            <a
              href="https://thewoc.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#F05A28]">
                  <Handshake aria-hidden="true" className="h-6 w-6" />
                </span>
                <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-[#94A3B8] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </div>
              <div className="mt-8">
                <p className="text-xs font-bold uppercase tracking-wide text-[#F05A28]">Community partner</p>
                <h3 className="mt-2 text-2xl font-bold text-[#172033]">WOC Community</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  Connect with a broader community of learners and builders.
                </p>
              </div>
            </a>
          </Reveal>

          <Reveal direction="up" delay={0.08} className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wide text-[#F05A28]">Platforms covered in learning</p>
              <h3 className="mt-2 text-xl font-bold text-[#172033]">Practice with familiar tools</h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {learningPlatforms.map((platform) => (
                  <span key={platform} className="rounded-xl border border-[#E5E7EB] bg-[#FFFDF9] px-4 py-3 text-sm font-bold text-[#172033]">
                    {platform}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-[#64748B]">
                Platform names describe course topics; they do not imply sponsorship or partnership.
              </p>
              <Link href="/contact" className="mt-auto pt-6 text-sm font-bold text-[#F05A28] hover:underline">
                Interested in partnering with Elevate? Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
