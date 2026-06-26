"use client";

import React, { useState } from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Section } from "../layout/section";

export const CarouselThreeCards = ({ data }: { data: any }) => {
  const cards = data.cards || [];
  const [startIndex, setStartIndex] = useState(0);

  const nextSlide = () => {
    if (startIndex + 3 < cards.length) {
      setStartIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex((prev) => prev - 1);
    }
  };

  return (
    <Section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            {data.supertitle && (
              <span
                data-tina-field={tinaField(data, "supertitle")}
                className="font-sans text-xs uppercase tracking-[0.2em] text-accent-coral font-semibold mb-3 block"
              >
                {data.supertitle}
              </span>
            )}
            {data.title && (
              <h2
                data-tina-field={tinaField(data, "title")}
                className="font-sans text-3xl font-light tracking-tight text-primary-navy md:text-4xl lg:text-5xl leading-tight"
              >
                {data.title}
              </h2>
            )}
          </div>

          {/* Navigation Controls */}
          {cards.length > 3 && (
            <div className="flex gap-2">
              <button
                onClick={prevSlide}
                disabled={startIndex === 0}
                className="flex items-center justify-center rounded-full border border-light-gray-blue bg-white text-primary-navy hover:bg-[#F7F8FA] size-11 transition disabled:opacity-40 disabled:pointer-events-none"
                aria-label="Previous service"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                onClick={nextSlide}
                disabled={startIndex + 3 >= cards.length}
                className="flex items-center justify-center rounded-full border border-light-gray-blue bg-white text-primary-navy hover:bg-[#F7F8FA] size-11 transition disabled:opacity-40 disabled:pointer-events-none"
                aria-label="Next service"
              >
                <ArrowRight className="size-5" />
              </button>
            </div>
          )}
        </div>

        {/* Responsive Grid/List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 overflow-hidden">
          {cards.slice(startIndex, startIndex + 3).map((card: any, i: number) => (
            <div
              key={i}
              data-tina-field={tinaField(card)}
              className="bg-white p-8 rounded-xl border border-light-gray-blue/50 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col h-full"
            >
              {/* Optional 1:1 Image */}
              {card.imageUrl && (
                <div className="relative aspect-square w-full bg-light-gray-blue rounded-lg overflow-hidden mb-6">
                  <Image
                    src={card.imageUrl}
                    alt={card.title || "Service Highlights"}
                    fill
                    className="object-cover object-center"
                    loading="lazy"
                  />
                </div>
              )}
              <h3
                data-tina-field={tinaField(card, "title")}
                className="font-sans text-xl font-medium text-primary-navy mb-3"
              >
                {card.title}
              </h3>
              <p
                data-tina-field={tinaField(card, "description")}
                className="font-mitr text-sm text-text-secondary font-light leading-relaxed mb-6 flex-1"
              >
                {card.description}
              </p>
              {card.link && (
                <Link
                  data-tina-field={tinaField(card, "linkLabel")}
                  href={card.link}
                  className="font-sans text-sm font-semibold text-accent-coral hover:underline mt-auto self-start"
                >
                  {card.linkLabel || "รายละเอียดเพิ่มเติม"} &rarr;
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export const carouselThreeCardsBlockSchema: Template = {
  name: "carouselThreeCards",
  label: "Carousel Three Cards",
  ui: {
    previewSrc: "/blocks/features.png",
    defaultItem: {
      supertitle: "Our Highlights",
      title: "บริการยอดนิยมของคลินิก",
      cards: [
        {
          title: "Laser Skin Resurfacing",
          description: "เทคโนโลยีเลเซอร์ความละเอียดสูง ช่วยผลัดเซลล์ผิวหน้าให้เรียบเนียน กระชับรูขุมขน และลดรอยหลุมสิวลึกได้อย่างอ่อนโยน",
          imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400",
          link: "/other-services",
          linkLabel: "ดูรายละเอียดโปรแกรม",
        },
      ],
    },
  },
  fields: [
    {
      type: "string",
      label: "Supertitle",
      name: "supertitle",
    },
    {
      type: "string",
      label: "Title",
      name: "title",
    },
    {
      type: "object",
      label: "Cards",
      name: "cards",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || "Card" }),
      },
      fields: [
        {
          type: "string",
          label: "Title",
          name: "title",
        },
        {
          type: "string",
          label: "Description (Thai)",
          name: "description",
          ui: {
            component: "textarea",
          },
        },
        {
          type: "image",
          label: "Card Image (1:1 / 4:5)",
          name: "imageUrl",
        },
        {
          type: "string",
          label: "Link URL",
          name: "link",
        },
        {
          type: "string",
          label: "Link Label",
          name: "linkLabel",
        },
      ],
    },
  ],
};
