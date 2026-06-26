"use client";
import React, { useState } from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { components } from "../mdx-components";
import { Section } from "../layout/section";
import { ChevronDown } from "lucide-react";

export const FaqAccordion = ({ data }: { data: any }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section className="py-16 md:py-24 bg-[#F7F8FA]">
      <div className="mx-auto max-w-[800px]" data-tina-field={tinaField(data)}>
        {/* Section Header */}
        <div className="text-center mb-12">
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
              className="font-sans text-3xl font-light tracking-tight text-primary-navy md:text-4xl leading-tight mb-4"
            >
              {data.title}
            </h2>
          )}
          {data.description && (
            <p
              data-tina-field={tinaField(data, "description")}
              className="font-mitr text-text-secondary text-sm md:text-base font-light"
            >
              {data.description}
            </p>
          )}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {data.items &&
            data.items.map((item: any, i: number) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  data-tina-field={tinaField(item)}
                  className="bg-white rounded-xl border border-light-gray-blue/50 overflow-hidden shadow-xs transition duration-200"
                >
                  <button
                    onClick={() => toggleIndex(i)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-hidden"
                  >
                    <span
                      data-tina-field={tinaField(item, "question")}
                      className="font-sans text-base font-medium text-primary-navy pr-4"
                    >
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`size-5 text-text-secondary transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180 text-primary-navy" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "max-h-[500px] border-t border-light-gray-blue/20"
                        : "max-h-0"
                    } overflow-hidden`}
                  >
                    <div
                      data-tina-field={tinaField(item, "answer")}
                      className="p-6 font-mitr text-sm text-text-secondary font-light leading-relaxed prose prose-sm max-w-none"
                    >
                      {item.answer && (
                        <TinaMarkdown content={item.answer} components={components} />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </Section>
  );
};

export const faqAccordionBlockSchema: Template = {
  name: "faqAccordion",
  label: "FAQ Accordion",
  ui: {
    previewSrc: "/blocks/content.png",
    defaultItem: {
      supertitle: "Frequently Asked Questions",
      title: "คำถามที่พบบ่อย",
      description: "ข้อมูลเพิ่มเติมเกี่ยวกับบริการและการเตรียมตัวก่อนเข้ารับบริการ",
      items: [
        {
          question: "หลังทำเลเซอร์ต้องดูแลตัวเองอย่างไร?",
          answer: {
            type: "root",
            children: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "ควรหลีกเลี่ยงแสงแดดจัดอย่างน้อย 1-2 สัปดาห์ ทาครีมกันแดดที่มีค่า SPF 50 ขึ้นไป และงดการขัดหรือสครับผิวหน้าในช่วง 3 วันแรก",
                  },
                ],
              },
            ],
          },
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
      type: "string",
      label: "Description",
      name: "description",
    },
    {
      type: "object",
      label: "FAQ Items",
      name: "items",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.question || "FAQ Item" }),
      },
      fields: [
        {
          type: "string",
          label: "Question",
          name: "question",
        },
        {
          type: "rich-text",
          label: "Answer",
          name: "answer",
        },
      ],
    },
  ],
};
