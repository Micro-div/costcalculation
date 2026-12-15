import type { IconName } from "@/types";
import { Icon } from "@/components/common/Icon";
import { Reveal } from "@/components/common/Reveal";
import { EstimateActionButton } from "./EstimateActionButton";

export function WhyCostCalc() {
  return (
    <section id="why-costcalc" className="section-pad scroll-mt-20 bg-[#f7f7f9]">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
        <div>
          <Reveal>
            <p className="eyebrow">More than a number</p>
          </Reveal>
          <Reveal delay={80} className="mt-2">
            <h2 className="section-title leading-tight">
              Understand the investment before you hire anyone.
            </h2>
          </Reveal>
          <Reveal delay={160} className="mt-4">
            <p className="section-lead">
              CostCalc turns a simple project description into a structured
              estimate that makes sense to customers, freelancers and small
              businesses.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-6 inline-block">
            <EstimateActionButton
              label="Create my free estimate"
              className="btn btn-primary"
            />
          </Reveal>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              icon: "globe" as IconName,
              title: "Localized pricing",
              text: "Costs adapt to the selected country, city, currency and local market conditions.",
            },
            {
              icon: "calculator" as IconName,
              title: "Transparent numbers",
              text: "See labour, tools, contingency, taxes and every other included cost.",
            },
            {
              icon: "file-text" as IconName,
              title: "Ready-to-send quotes",
              text: "Edit line items and turn your estimate into a professional PDF quotation.",
            },
            {
              icon: "shield" as IconName,
              title: "Confidence included",
              text: "Know how complete the input is and where professional review may still be needed.",
            },
          ].map((feature, i) => (
            <Reveal key={feature.title} delay={i * 70} className="h-full">
              <div className="card h-full p-5">
                <span className="icon-tile">
                  <Icon name={feature.icon} />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#1c1a22]">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#67626f]">
                  {feature.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
