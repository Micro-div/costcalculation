"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { GeneratingOverlay } from "@/components/common/GeneratingOverlay";
import { Toast } from "@/components/common/Toast";
import { EstimateResultSection } from "@/components/home/EstimateResult";
import { Estimator } from "@/components/home/Estimator";
import { HeroIntro } from "@/components/home/HeroIntro";
import { useEstimateStudio } from "@/components/home/useEstimateStudio";
import { Header } from "@/components/layout/Header";
import { QuoteModal } from "@/components/quotation/QuoteModal";
import { ShareModal } from "@/components/share/ShareModal";
import { countries, locations, categories } from "@/constants";
import { scrollToSection } from "@/lib";
import type { CategoryId, EstimateResult, LocationId } from "@/types";

interface HomeExperienceProps {
  /** Server-rendered static sections, placed between the interactive areas. */
  services: ReactNode;
  carousel: ReactNode;
  animation: ReactNode;
  howItWorks: ReactNode;
  whyCostCalc: ReactNode;
  cta: ReactNode;
  footer: ReactNode;
}

/**
 * Owns everything interactive on the home page. The static marketing sections
 * are passed in as slots so they stay server components and ship no client JS.
 */
export function HomeExperience({
  services,
  carousel,
  animation,
  howItWorks,
  whyCostCalc,
  cta,
  footer,
}: HomeExperienceProps) {
  const studio = useEstimateStudio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [titleAnimDone, setTitleAnimDone] = useState(false);
  const appliedCalculatorQuery = useRef(false);
  // Keep the latest category handler without re-binding the document listener
  // on every keystroke in the estimator.
  const chooseCategoryRef = useRef(studio.chooseCategory);
  chooseCategoryRef.current = studio.chooseCategory;
  // A stable callback lets the memoized chat widget skip unrelated estimator
  // re-renders while the visitor types.
  const createEstimateFromChatRef = useRef(studio.createEstimateFromChat);
  createEstimateFromChatRef.current = studio.createEstimateFromChat;
  const createEstimateFromChat = useCallback(
    (text: string, chosenLocationId?: LocationId) =>
      createEstimateFromChatRef.current(text, chosenLocationId),
    [],
  );

  useEffect(() => {
    const onTitleDone = () => setTitleAnimDone(true);
    window.addEventListener("costcalc:hero-title-done", onTitleDone);
    return () =>
      window.removeEventListener("costcalc:hero-title-done", onTitleDone);
  }, []);

  // Calculator links across the site point to /?calculator=<id>#estimator.
  // Apply the category once on arrival, then leave the estimator alone.
  useEffect(() => {
    const applyCalculator = (search: string, scroll: boolean) => {
      const params = new URLSearchParams(search);
      if (params.has("estimate")) return;
      const id = params.get("calculator");
      if (!id || !categories.some((category) => category.id === id)) return;

      chooseCategoryRef.current(id as CategoryId);
      if (scroll) window.setTimeout(() => scrollToSection("estimator"), 120);
    };

    if (!appliedCalculatorQuery.current) {
      appliedCalculatorQuery.current = true;
      applyCalculator(window.location.search, true);
    }

    // Navigating from the home page itself keeps this component mounted, so the
    // effect would not run again. Read the clicked link instead of the URL.
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href*="calculator="]');
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin || url.pathname !== "/") return;
      applyCalculator(url.search, false);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <a href="#estimator" className="skip-link">
        Skip to estimator
      </a>
      <Header
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((open) => !open)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onEstimateClick={studio.resetEstimate}
        history={studio.history}
        onLoadHistory={studio.loadHistoryEntry}
        onDeleteHistory={studio.deleteHistoryEntry}
        onClearHistory={studio.clearHistory}
      />

      <main
        id="top"
        className="min-h-screen overflow-x-clip bg-[#f8f8fb] text-[#1d1b24]"
      >
        {studio.shareError && (
          <div
            role="alert"
            className="border-b border-[#f0c9cf] bg-[#fff5f6] px-5 py-3 text-center text-sm font-semibold text-[#8a2432]"
          >
            {studio.shareError}
          </div>
        )}

        <HeroIntro
          estimator={
            <Estimator
              stage={studio.stage}
              activeStep={studio.activeStep}
              description={studio.description}
              categoryId={studio.categoryId}
              locationId={studio.locationId}
              sizeId={studio.sizeId}
              qualityId={studio.qualityId}
              questionStep={studio.questionStep}
              estimate={studio.estimate}
              needsInfo={studio.needsInfo}
              descriptionReady={studio.descriptionReady}
              selectedCategory={studio.selectedCategory}
              selectedLocation={studio.selectedLocation}
              onDescriptionChange={studio.changeDescription}
              onCategoryChange={studio.changeCategory}
              onLocationChange={studio.changeLocation}
              onSizeChange={studio.changeSize}
              onQualityChange={studio.changeQuality}
              onSubmitDescription={studio.beginEstimate}
              onBack={studio.backQuestion}
              onContinueQuestions={studio.continueQuestions}
              isPreparingDetails={studio.isPreparingDetails}
              isGenerating={studio.isGenerating}
              estimateError={studio.estimateError}
              onRetryEstimate={studio.retryEstimate}
              onViewEstimate={() => scrollToSection("estimate-result")}
            />
          }
        />

        {studio.estimate && (
          <EstimateResultSection
            estimate={studio.estimate}
            onSave={studio.saveEstimate}
            onShare={studio.shareEstimate}
            onOpenQuotation={studio.openQuotation}
            onNewEstimate={studio.resetEstimate}
          />
        )}

        {services}

        {carousel}

        {animation}

        {howItWorks}

        {whyCostCalc}

        {cta}

        {footer}

        {studio.quoteOpen && (studio.quoteEstimate ?? studio.estimate) && (
          <QuoteModal
            estimate={
              (studio.quoteEstimate ?? studio.estimate) as EstimateResult
            }
            items={studio.quoteItems}
            onChange={studio.setQuoteItems}
            onClose={studio.closeQuote}
            notify={studio.notify}
            onSaveDraft={studio.saveDraft}
            isEditingDraft={studio.loadedDraftId !== null}
          />
        )}

        {studio.shareOpen && studio.estimate && (
          <ShareModal
            estimate={studio.estimate}
            shareUrl={studio.buildShareUrl()}
            onClose={() => studio.setShareOpen(false)}
            notify={studio.notify}
            onDownloadPdf={studio.openQuotation}
          />
        )}
        <Toast message={studio.toast} />
        <Toast message={studio.errorToast} error />

        <GeneratingOverlay showing={studio.isGenerating} />
      </main>

      <ChatWidget
        countries={countries}
        locations={locations}
        onCreateEstimate={createEstimateFromChat}
        bounceOnTitleEnd={titleAnimDone}
      />
    </>
  );
}
