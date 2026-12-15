import type { IconName } from "@/types";
import Image from "next/image";
import { Icon } from "@/components/common/Icon";
import { Reveal } from "@/components/common/Reveal";

const showcaseImages = [
  { src: "/web.png", alt: "Web development" },
  { src: "/uiux.png", alt: "UI/UX design" },
  { src: "/ecommerce.png", alt: "E-commerce" },
  { src: "/cost.png", alt: "Cost estimation" },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-[#e6e4eb] bg-white"
    >
      <div className="container-page py-14 sm:py-20">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow">How it works</p>
          </Reveal>
          <Reveal delay={80} className="mt-2">
            <h2 className="section-title">
              From an idea to a clear estimate in three steps.
            </h2>
          </Reveal>
          <Reveal delay={160} className="mt-3">
            <p className="section-lead">
              No spreadsheets, phone calls or confusing price lists. Just a more
              informed way to plan.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: "sparkles" as IconName,
              number: "01",
              title: "Describe your project",
              text: "Write what you need in everyday language, or choose one of our service categories.",
            },
            {
              icon: "users" as IconName,
              number: "02",
              title: "Answer a few questions",
              text: "Confirm the project size, quality and location so the estimate can be more accurate.",
            },
            {
              icon: "file-text" as IconName,
              number: "03",
              title: "Get costs and a quote",
              text: "Review the full breakdown, scope and timeline, then create a client-ready quotation.",
            },
          ].map((step, i) => (
            <Reveal key={step.number} delay={i * 70} className="h-full">
              <div className="card h-full p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="icon-tile">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold tracking-[0.12em] text-[#a09aa8]">
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#1c1a22]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#67626f]">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={220} className="mt-8">
          <div className="card grid items-center gap-6 overflow-hidden p-5 sm:p-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
            <div>
              <span className="badge bg-[#f1eeff] text-[#5743b8]">
                PROJECT SHOWCASE
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-[#1c1a22]">
                Plan Your Project With Confidence
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-[#67626f]">
                Get instant, localized project cost estimates with clear scope
                and professional quotations. From web apps to AI solutions, know
                the investment before you commit.
              </p>
              <a href="#estimator" className="btn btn-primary mt-5">
                Get Estimate
                <Icon name="arrow-right" className="h-4 w-4" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {showcaseImages.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#f1eef5]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 45vw, 180px"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
