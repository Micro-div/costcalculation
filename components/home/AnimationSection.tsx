import { Reveal } from "@/components/common/Reveal";
import { Icon } from "@/components/common/Icon";
import type { IconName } from "@/types";

const animationFeatures: Array<{
  id: number;
  icon: IconName;
  title: string;
  description: string;
}> = [
  {
    id: 1,
    icon: "zap",
    title: "Instant Estimates",
    description:
      "Get accurate project costs in minutes, not days. AI-powered analysis delivers results instantly.",
  },
  {
    id: 2,
    icon: "globe",
    title: "Global Pricing",
    description:
      "Localized costs for 28 countries and 161 cities. Currency, labor rates, and market conditions included.",
  },
  {
    id: 3,
    icon: "file-text",
    title: "Professional Quotes",
    description:
      "Generate polished PDF quotations with line items, terms, and branding. Ready to send to clients.",
  },
  {
    id: 4,
    icon: "shield",
    title: "Confidence Scoring",
    description:
      "Know how complete your estimate is. AI flags missing info and suggests professional review where needed.",
  },
];

export function AnimationSection() {
  return (
    <section
      id="animation-showcase"
      className="section-pad scroll-mt-20 bg-[#f7f7f9]"
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow">Why CostCalc</p>
          </Reveal>
          <Reveal delay={80} className="mt-2">
            <h2 className="section-title">Built for modern project planning.</h2>
          </Reveal>
          <Reveal delay={160} className="mt-3">
            <p className="section-lead">
              Every feature is designed to give you clarity, confidence, and
              speed. See how they work together to transform your estimation
              workflow.
            </p>
          </Reveal>
        </div>

        <Reveal delay={220} className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {animationFeatures.map((feature) => (
              <div key={feature.id} className="card h-full p-5">
                <span className="icon-tile">
                  <Icon name={feature.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#1c1a22]">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#67626f]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
