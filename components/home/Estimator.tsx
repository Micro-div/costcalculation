"use client";

import type { FormEvent } from "react";
import {
  categories,
  countries,
  locations,
  projectSizes,
  qualityOptions,
} from "@/constants";
import {
  formatCompactCurrency,
  formatCurrency,
  formatDurationRange,
} from "@/lib";
import type {
  Category,
  CategoryId,
  EstimateResult,
  IconName,
  Location,
  LocationId,
  ProjectSizeId,
  QualityId,
  Stage,
} from "@/types";
import { Icon } from "@/components/common/Icon";
import { LocationSelect } from "@/components/common/LocationSelect";

export interface EstimatorProps {
  stage: Stage;
  activeStep: number;
  description: string;
  categoryId: CategoryId;
  locationId: LocationId;
  sizeId: ProjectSizeId;
  qualityId: QualityId;
  questionStep: number;
  estimate: EstimateResult | null;
  needsInfo: { understood: string; questions: string[] } | null;
  descriptionReady: boolean;
  selectedCategory: Category;
  selectedLocation: Location;
  onDescriptionChange: (value: string) => void;
  onCategoryChange: (id: CategoryId) => void;
  onLocationChange: (id: LocationId) => void;
  onSizeChange: (id: ProjectSizeId) => void;
  onQualityChange: (id: QualityId) => void;
  onSubmitDescription: (event: FormEvent<HTMLFormElement>) => void;
  onBack: () => void;
  onContinueQuestions: () => void;
  isPreparingDetails: boolean;
  isGenerating: boolean;
  estimateError: string;
  onRetryEstimate: () => void;
  onViewEstimate: () => void;
}

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export function Estimator({
  stage,
  activeStep,
  description,
  categoryId,
  locationId,
  sizeId,
  qualityId,
  questionStep,
  estimate,
  needsInfo,
  descriptionReady,
  selectedCategory,
  selectedLocation,
  onDescriptionChange,
  onCategoryChange,
  onLocationChange,
  onSizeChange,
  onQualityChange,
  onSubmitDescription,
  onBack,
  onContinueQuestions,
  isPreparingDetails,
  isGenerating,
  estimateError,
  onRetryEstimate,
  onViewEstimate,
}: EstimatorProps) {
  return (
    <div className="estimator-card relative overflow-hidden rounded-2xl border border-[#e2dfe8] bg-white shadow-[0_12px_32px_rgba(24,21,32,0.08)]">
      <div className="px-4 pb-1 pt-4 sm:px-5 sm:pt-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#1c1a22]">
              {stage === "describe"
                ? needsInfo
                  ? "A few quick details"
                  : "Describe your project"
                : stage === "details"
                  ? "A few quick details"
                  : isGenerating
                    ? "Preparing your estimate"
                    : "Your estimate is ready"}
            </p>
            <p className="mt-0.5 text-xs text-[#7b7682]">
              Free · No account needed
            </p>
          </div>
          <span className="badge hidden bg-[#f1eeff] text-[#5743b8] sm:inline-flex">
            <Icon name="zap" className="h-3.5 w-3.5" />
            Live estimate
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Describe", "Details", "Estimate"].map((label, index) => (
            <div key={label}>
              <div
                className={`h-1 rounded-full transition-colors ${
                  index === activeStep
                    ? "bg-[#6754e7]"
                    : index < activeStep
                      ? "bg-[#c7bdf5]"
                      : "bg-[#e9e6ee]"
                }`}
              />
              <p
                className={`mt-1.5 truncate text-xs font-semibold ${
                  index === activeStep
                    ? "text-[#5743b8]"
                    : index < activeStep
                      ? "text-[#7d72b8]"
                      : "text-[#97929f]"
                }`}
                aria-current={index === activeStep ? "step" : undefined}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        key={`${stage}-${questionStep}-${estimate ? "ready" : "pending"}`}
        className="estimator-step p-4 sm:p-5"
      >
        {stage === "describe" && (
          <>
            <form onSubmit={onSubmitDescription}>
              <label
                htmlFor="project-description"
                className="text-sm font-semibold text-[#1c1a22]"
              >
                What do you want to build or improve?
              </label>
              <div className="relative mt-2">
                <textarea
                  id="project-description"
                  value={description}
                  onChange={(event) =>
                    onDescriptionChange(event.target.value.slice(0, 500))
                  }
                  placeholder="For example: I need an ecommerce website for a clothing brand with payments, customer accounts and around 500 products..."
                  className="field min-h-[128px] resize-none pb-8 leading-6"
                />
                <span className="pointer-events-none absolute bottom-2.5 right-3 text-xs font-medium text-[#8b8594]">
                  {description.length}/500
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#7b7682]">
                Your description is sent to Groq to extract project
                requirements. Drafts are saved on this device; shared estimates
                are stored for 30 days.
              </p>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="sr-only">Project category</span>
                  <span className="relative block">
                    <Icon
                      name={selectedCategory.icon as IconName}
                      className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[#6754e7]"
                    />
                    <select
                      value={categoryId}
                      onChange={(event) => {
                        onCategoryChange(event.target.value as CategoryId);
                      }}
                      className="field appearance-none py-2.5 pl-10 pr-9 font-semibold"
                    >
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.shortName}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="chevron-down"
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b7682]"
                    />
                  </span>
                </label>
                <div>
                  <span className="sr-only">Project location</span>
                  <LocationSelect
                    countries={countries}
                    locations={locations}
                    value={locationId}
                    onChange={onLocationChange}
                    size="form"
                    ariaLabel="Project location"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!descriptionReady || isPreparingDetails}
                className="btn btn-primary mt-4 w-full"
              >
                {isPreparingDetails ? (
                  <>
                    <Spinner />
                    Preparing details…
                  </>
                ) : (
                  <>
                    Continue
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </>
                )}
              </button>
              <p className="mt-2 text-center text-xs text-[#8b8594]">
                {descriptionReady
                  ? "Two quick questions, then your estimate."
                  : "Add a few details above to continue."}
              </p>
              {estimateError && (
                <div
                  role="alert"
                  className="mt-3 flex flex-col gap-3 rounded-lg border border-[#f0c9cf] bg-[#fff5f6] p-3 text-sm text-[#8a2432] sm:flex-row sm:items-center sm:justify-between"
                >
                  <p>{estimateError}</p>
                  <button
                    type="button"
                    onClick={onRetryEstimate}
                    disabled={isGenerating}
                    className="btn btn-secondary min-h-[36px] shrink-0 px-3 py-1.5 text-xs text-[#8a2432]"
                  >
                    <Icon name="rotate" className="h-3.5 w-3.5" />
                    Retry
                  </button>
                </div>
              )}
            </form>

            {needsInfo && (
              <div className="mt-3 flex items-start gap-3 rounded-xl border border-[#e2ddf5] bg-[#f8f6ff] p-3.5">
                <span className="icon-tile h-8 w-8">
                  <Icon name="sparkles" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5743b8]">
                    A little more detail
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-5 text-[#322e3b]">
                    {needsInfo.understood}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {needsInfo.questions.map((question) => (
                      <li
                        key={question}
                        className="flex items-start gap-2 text-xs leading-5 text-[#67626f]"
                      >
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#b0a4e8]" />
                        {question}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1.5 text-xs leading-4 text-[#8b8594]">
                    Add those details to your description, then submit it again.
                  </p>
                </div>
              </div>
            )}
          </>
        )}

        {stage === "details" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="badge bg-[#f1eeff] text-[#5743b8]">
                Quick question {questionStep + 1} of 2
              </span>
              <span className="min-w-0 truncate text-xs font-medium text-[#7b7682]">
                {selectedCategory.shortName} · {selectedLocation.city}
              </span>
            </div>

            <div className="mt-4">
              <LocationSelect
                countries={countries}
                locations={locations}
                value={locationId}
                onChange={onLocationChange}
                size="form"
                ariaLabel="Project location"
              />
            </div>

            {questionStep === 0 ? (
              <div className="mt-5">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#1c1a22]">
                  How large is your project?
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-[#67626f]">
                  This helps us estimate the team, time and overall investment.
                </p>
                <div className="mt-4 grid gap-2.5">
                  {projectSizes.map((size) => {
                    const selected = sizeId === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onSizeChange(size.id)}
                        className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                          selected
                            ? "border-[#6754e7] bg-[#f5f3ff]"
                            : "border-[#e3e0e8] bg-white hover:border-[#c9c2e8] hover:bg-[#fbfaff]"
                        }`}
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                            selected
                              ? "bg-[#6754e7] text-white"
                              : "bg-[#f0eef3] text-[#7b7682]"
                          }`}
                        >
                          <Icon
                            name={selected ? "check" : "layers"}
                            className="h-4 w-4"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-[#2e2a36]">
                            {size.name}
                          </span>
                          <span className="mt-0.5 block text-xs leading-5 text-[#7b7682]">
                            {size.example}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#1c1a22]">
                  What level of quality do you need?
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-[#67626f]">
                  Pick the option that feels closest to your expectations.
                </p>
                <div className="mt-4 grid gap-2.5">
                  {qualityOptions.map((quality) => {
                    const selected = qualityId === quality.id;
                    return (
                      <button
                        key={quality.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onQualityChange(quality.id)}
                        className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                          selected
                            ? "border-[#6754e7] bg-[#f5f3ff]"
                            : "border-[#e3e0e8] bg-white hover:border-[#c9c2e8] hover:bg-[#fbfaff]"
                        }`}
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                            selected
                              ? "bg-[#6754e7] text-white"
                              : "bg-[#f0eef3] text-[#7b7682]"
                          }`}
                        >
                          <Icon
                            name={selected ? "check" : "sparkles"}
                            className="h-4 w-4"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-[#2e2a36]">
                            {quality.name}
                          </span>
                          <span className="mt-0.5 block text-xs leading-5 text-[#7b7682]">
                            {quality.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {estimateError && (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-[#fff5f6] p-3 text-sm text-[#8a2432]"
              >
                {estimateError}
              </p>
            )}

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={onBack}
                disabled={isGenerating}
                className="btn btn-secondary"
              >
                <Icon name="chevron-left" className="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                onClick={onContinueQuestions}
                disabled={isGenerating}
                className="btn btn-primary"
              >
                {isGenerating ? (
                  <>
                    <Spinner />
                    Generating…
                  </>
                ) : (
                  <>
                    {questionStep === 0 ? "Continue" : "Generate my estimate"}
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
            <p className="mt-2.5 text-center text-xs text-[#8b8594]">
              {questionStep === 0
                ? "Next: choose the quality level."
                : "Location, currency and local rates are included."}
            </p>
          </div>
        )}

        {stage === "complete" && isGenerating && !estimate && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl border border-[#e2dfe8] bg-[#faf9fc] px-6 py-10 text-center"
          >
            <span className="icon-tile mx-auto h-11 w-11">
              <Icon name="rotate" className="h-5 w-5 animate-spin" />
            </span>
            <p className="mt-4 text-base font-bold text-[#1c1a22]">
              Generating your estimate
            </p>
            <p className="mt-1 text-sm text-[#67626f]">
              Your confirmed details are being priced securely.
            </p>
          </div>
        )}

        {stage === "complete" && estimate && (
          <div className="rounded-xl border border-[#dcd7f3] bg-[#faf9ff] p-4 sm:p-5">
            <div className="flex items-start gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e8f6ef] text-[#187a55]">
                <Icon name="check" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#187a55]">
                  Estimate complete
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#17151c]">
                  {formatCurrency(estimate.total, estimate.location)}
                </h2>
                <p className="mt-1 text-sm text-[#67626f]">
                  Typical investment for{" "}
                  {(estimate.projectTypeLabel ?? estimate.category.shortName)
                    .charAt(0)
                    .toLowerCase() +
                    (estimate.projectTypeLabel ??
                      estimate.category.shortName
                    ).slice(1)}{" "}
                  in {estimate.location.city}
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 divide-x divide-[#e6e3ec] rounded-xl border border-[#e6e3ec] bg-white py-3 text-center">
              <div className="px-2">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7b7682]">
                  Confidence
                </p>
                <p className="mt-1 text-sm font-bold text-[#2e2a36]">
                  {estimate.confidence}%
                </p>
              </div>
              <div className="px-2">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7b7682]">
                  Timeline
                </p>
                <p className="mt-1 text-sm font-bold text-[#2e2a36]">
                  {formatDurationRange(
                    estimate.durationMin,
                    estimate.durationMax,
                    estimate.durationUnit,
                    true,
                  )}
                </p>
              </div>
              <div className="px-2">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7b7682]">
                  Range
                </p>
                <p className="mt-1 text-sm font-bold text-[#2e2a36]">
                  {formatCompactCurrency(estimate.low, estimate.location)}–
                  {formatCompactCurrency(estimate.high, estimate.location)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onViewEstimate}
              className="btn btn-primary mt-4 w-full"
            >
              View detailed estimate
              <Icon name="arrow-right" className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#efedf3] px-4 py-3 text-xs font-medium text-[#7b7682]">
        <span className="flex items-center gap-1.5">
          <Icon name="check" className="h-3.5 w-3.5" />
          No sign-up needed
        </span>
        <span className="flex items-center gap-1.5">
          <Icon name="calculator" className="h-3.5 w-3.5" />
          Transparent pricing
        </span>
        <span className="flex items-center gap-1.5">
          <Icon name="clock" className="h-3.5 w-3.5" />
          Takes under a minute
        </span>
      </div>
    </div>
  );
}
