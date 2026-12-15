import Link from "next/link";

type CtaBannerProps = {
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  /** Leave secondaryLabel empty ("") to hide the secondary link. */
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CtaBanner({
  eyebrow = "Free · No account needed",
  titleLine1 = "Your next project",
  titleLine2 = "starts with a number.",
  description = "Get a clear localized estimate and see what it takes to bring your project to life.",
  primaryLabel = "Start my free estimate",
  primaryHref = "/#estimator",
  secondaryLabel = "See how it works",
  secondaryHref = "/#how-it-works",
}: CtaBannerProps) {
  return (
    <section
      className="overflow-hidden rounded-2xl bg-[#17151c] px-6 py-10 text-white sm:px-10 sm:py-12"
      aria-labelledby="cc-cta-title"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9afe4]">
          {eyebrow}
        </p>
        <h2
          id="cc-cta-title"
          className="mt-3 text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl"
        >
          {titleLine1}
          <br />
          {titleLine2}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#b3aeba] sm:text-base">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href={primaryHref} className="btn btn-primary bg-white text-[#17151c] hover:bg-[#ece9f5]">
            {primaryLabel}
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4 fill-none stroke-current stroke-2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>

          {secondaryLabel && secondaryHref ? (
            <Link
              href={secondaryHref}
              className="btn border border-white/25 text-white hover:bg-white/10"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
