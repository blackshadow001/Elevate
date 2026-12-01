import { Quote } from "lucide-react";
import { illustrativeLearningStories } from "@/data/testimonials";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section aria-labelledby="learning-stories-title" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <Reveal direction="up">
            <div className="text-xs font-bold tracking-wider uppercase text-[#FF6B35] mb-2">
              Illustrative examples
            </div>
          </Reveal>
          <Reveal variant="mask" delay={0.06}>
            <h2 id="learning-stories-title" className="text-3xl font-extrabold tracking-tight text-[#172033] sm:text-4xl">
              Where learning can take you
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.12}>
            <p className="mt-3 text-base text-[#64748B]">
              Explore the skills and projects learners can work toward on Elevate. These are examples, not learner reviews.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {illustrativeLearningStories.map((story, index) => (
            <Reveal key={story.id} direction="up" delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-[#FFFDF9] p-6 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
                <Quote aria-hidden="true" className="mb-4 h-8 w-8 text-[#FF6B35]/30" />
                <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#FF6B35]">{story.subject}</p>
                <p className="flex-1 text-sm leading-relaxed text-[#172033]">{story.content}</p>
                <div className="mt-6 border-t border-[#E5E7EB] pt-4 text-sm font-semibold text-[#172033]">
                  {story.role}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
