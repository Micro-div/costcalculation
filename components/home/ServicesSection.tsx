import { categories, locations } from "@/constants";
import { Reveal } from "@/components/common/Reveal";
import { getCategoryRanges } from "@/lib";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  const location = locations.find((item) => item.id === "us");
  if (!location) {
    throw new Error("Default pricing location is missing.");
  }
  const categoryRanges = new Map(
    getCategoryRanges(location).map(({ id, range }) => [id, range]),
  );

  return (
    <section id="services" className="section-pad scroll-mt-20 bg-[#f7f7f9]">
      <div className="container-page">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <p className="eyebrow">Popular categories</p>
            </Reveal>
            <Reveal delay={80} className="mt-2">
              <h2 className="section-title max-w-xl">
                Start with the project you have in mind.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="max-w-md text-sm leading-6 text-[#67626f]">
              Choose a category to prefill your project. You can change it at
              any time.
            </p>
          </Reveal>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, i) => {
            const range = categoryRanges.get(category.id);
            if (!range) {
              throw new Error(`Missing calculated range for ${category.id}.`);
            }
            return (
              <Reveal key={category.id} delay={i * 70} className="h-full">
                <ServiceCard category={category} range={range} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
