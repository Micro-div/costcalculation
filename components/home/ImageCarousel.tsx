"use client";

import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { Icon } from "@/components/common/Icon";

interface CarouselImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
}

const carouselImages: CarouselImage[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=960&q=75",
    alt: "Web development project",
    title: "Web Applications",
    description:
      "Custom web apps with modern frameworks and scalable architecture.",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=960&q=75",
    alt: "Mobile app development",
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications for iOS and Android.",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=960&q=75",
    alt: "E-commerce platform",
    title: "E-commerce Solutions",
    description:
      "Complete online stores with payment integration and inventory management.",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=960&q=75",
    alt: "SaaS platform dashboard",
    title: "SaaS Platforms",
    description:
      "Multi-tenant SaaS applications with subscription billing and analytics.",
  },
];

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length,
    );
  }, []);

  // Only advance while the carousel is near the viewport.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [inView, nextSlide]);

  return (
    <section
      ref={sectionRef}
      id="image-carousel"
      className="section-pad scroll-mt-20 bg-white"
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Project Showcase</p>
          <h2 className="section-title mt-2">Real projects, real results.</h2>
          <p className="section-lead mt-3">
            Explore a curated selection of project types we help estimate. Each
            category represents real-world development work with localized
            pricing.
          </p>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#e6e4eb] bg-[#f7f7f9]">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {carouselImages.map((image) => (
              <div
                key={image.id}
                className="relative min-h-[320px] w-full flex-shrink-0 sm:min-h-[400px]"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1136px"
                  loading="lazy"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div className="max-w-lg">
                    <span className="badge bg-white/15 text-white">
                      Featured category
                    </span>
                    <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                      {image.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/85 sm:text-base">
                      {image.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#2e2a36] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Previous slide"
          >
            <Icon name="chevron-left" className="h-5 w-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#2e2a36] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Next slide"
          >
            <Icon name="chevron-right" className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-5 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
