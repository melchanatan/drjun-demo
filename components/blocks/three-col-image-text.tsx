"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "../layout/section";

export const ThreeColImageText = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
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

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.cards &&
            data.cards.map((card: any, i: number) => (
              <div
                key={i}
                data-tina-field={tinaField(card)}
                className="bg-[#F7F8FA] rounded-xl overflow-hidden border border-light-gray-blue/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col h-full"
              >
                {/* 4:5 image container */}
                {card.imageUrl && (
                  <div className="relative aspect-4/5 w-full bg-light-gray-blue overflow-hidden">
                    <Image
                      src={card.imageUrl}
                      alt={card.title || "Editorial image"}
                      fill
                      className="object-cover object-center transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <h3
                    data-tina-field={tinaField(card, "title")}
                    className="font-sans text-xl font-semibold text-primary-navy mb-3 line-clamp-2"
                  >
                    {card.title}
                  </h3>
                  <p
                    data-tina-field={tinaField(card, "description")}
                    className="font-mitr text-sm text-text-secondary font-light leading-relaxed mb-6 flex-1 line-clamp-3"
                  >
                    {card.description}
                  </p>
                  {card.link && (
                    <Link
                      data-tina-field={tinaField(card, "linkLabel")}
                      href={card.link}
                      className="font-sans text-sm font-semibold text-primary-navy hover:text-accent-coral flex items-center gap-1.5 transition-colors self-start mt-auto"
                    >
                      {card.linkLabel || "อ่านเพิ่มเติม"} &rarr;
                    </Link>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </Section>
  );
};

export const threeColImageTextBlockSchema: Template = {
  name: "threeColImageText",
  label: "3-Col Image Text",
  ui: {
    previewSrc: "/blocks/content.png",
    defaultItem: {
      supertitle: "Skin Knowledge Base",
      title: "บทความเด่นเรื่องสุขภาพผิว",
      cards: [
        {
          title: "วิธีจัดการกับสิวอักเสบอย่างถูกวิธี",
          description: "รักษาสิวอักเสบอย่างไรไม่ให้ทิ้งรอยดำและรอยแผลเป็นหลุมสิวลึกในอนาคต พร้อมคำแนะนำโดยตรงจากแพทย์ผิวหนัง",
          imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13edd793be?q=80&w=600",
          link: "/skin-problems-knowledge-base",
          linkLabel: "อ่านต่อบทความ",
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
          type: "image",
          label: "Card Image (4:5)",
          name: "imageUrl",
        },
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
