"use client";

import React, { useState, useEffect } from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const HeroImageCarousel = ({ data }: { data: any }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slides = data.slides || [];

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  if (slides.length === 0) return null;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  return (
    <div className="relative h-[650px] w-full overflow-hidden bg-bg-custom" data-tina-field={tinaField(data)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex items-center"
        >
          {/* Background Editorial Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src={currentSlide.imageUrl || "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200"}
              alt={currentSlide.headline || "Slide"}
              fill
              className="object-cover object-center brightness-[0.9] transition-transform duration-10000 scale-105"
              priority
            />
            {/* Subtle Gradient Overlay for Korean Minimalist Editorial Feel */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-navy/85 via-primary-navy/60 to-transparent" />
          </div>

          {/* Slide Content */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
            <div className="max-w-2xl text-white">
              {currentSlide.tagline && (
                <motion.span
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-sans text-xs uppercase tracking-[0.2em] text-mist-blue font-semibold block mb-4"
                >
                  {currentSlide.tagline}
                </motion.span>
              )}
              {currentSlide.headline && (
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="font-sans text-4xl font-light tracking-tight md:text-6xl lg:text-7xl text-white leading-tight"
                >
                  {currentSlide.headline}
                </motion.h1>
              )}
              {currentSlide.description && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="font-mitr mt-6 text-base font-light text-light-gray-blue/90 max-w-lg leading-relaxed"
                >
                  {currentSlide.description}
                </motion.p>
              )}
              
              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-10 flex flex-wrap gap-4 items-center"
              >
                {currentSlide.primaryActionLabel && (
                  <Link
                    href={currentSlide.primaryActionLink || "#"}
                    className="font-sans inline-flex items-center justify-center rounded-full bg-accent-coral text-white hover:bg-accent-coral/95 transition-all duration-300 hover:scale-102 hover:shadow-lg active:scale-98 h-12 lg:h-14 px-8 text-base font-medium shadow-md shadow-accent-coral/20"
                  >
                    {currentSlide.primaryActionLabel}
                  </Link>
                )}
                {currentSlide.secondaryActionLabel && (
                  <Link
                    href={currentSlide.secondaryActionLink || "#"}
                    className="font-sans inline-flex items-center justify-center rounded-full border border-white text-white hover:bg-white/10 transition-all duration-300 hover:scale-102 active:scale-98 h-12 lg:h-14 px-8 text-base font-medium"
                  >
                    {currentSlide.secondaryActionLabel}
                  </Link>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Navigation Controls */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/10 text-white hover:bg-white/20 md:flex size-12 backdrop-blur-xs transition"
            aria-label="Previous slide"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/10 text-white hover:bg-white/20 md:flex size-12 backdrop-blur-xs transition"
            aria-label="Next slide"
          >
            <ArrowRight className="size-5" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((_: any, idx: number) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? "w-8 bg-accent-coral" : "w-2 bg-white/40"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const heroImageCarouselBlockSchema: Template = {
  name: "heroImageCarousel",
  label: "Hero Image Carousel",
  ui: {
    previewSrc: "/blocks/hero.png",
    defaultItem: {
      slides: [
        {
          headline: "Premium Dermatology",
          tagline: "AESTHETIQUE CLINIC",
          description: "สัมผัสความงามอันประณีตระดับพรีเมียมจากนวัตกรรมดูแลผิวหน้าของประเทศเกาหลีใต้",
          imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200",
          primaryActionLabel: "จองปรึกษาแพทย์",
          primaryActionLink: "/contact-us",
        },
      ],
    },
  },
  fields: [
    {
      type: "object",
      label: "Slides",
      name: "slides",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.headline || "Slide" }),
      },
      fields: [
        {
          type: "string",
          label: "Headline",
          name: "headline",
        },
        {
          type: "string",
          label: "Tagline / Supertitle",
          name: "tagline",
        },
        {
          type: "string",
          label: "Description (Thai text)",
          name: "description",
          ui: {
            component: "textarea",
          },
        },
        {
          type: "image",
          label: "Editorial Background Image",
          name: "imageUrl",
        },
        {
          type: "string",
          label: "Primary Action Label",
          name: "primaryActionLabel",
        },
        {
          type: "string",
          label: "Primary Action Link",
          name: "primaryActionLink",
        },
        {
          type: "string",
          label: "Secondary Action Label",
          name: "secondaryActionLabel",
        },
        {
          type: "string",
          label: "Secondary Action Link",
          name: "secondaryActionLink",
        },
      ],
    },
  ],
};
