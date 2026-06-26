"use client";
import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { Section } from "../layout/section";

export const ChartBlock = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-24 bg-white">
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

        {/* Chart Bars */}
        <div className="space-y-6 bg-[#F7F8FA] p-8 rounded-xl border border-light-gray-blue/50">
          {data.items &&
            data.items.map((item: any, i: number) => {
              const val = Math.min(100, Math.max(0, item.value || 0));
              return (
                <div key={i} data-tina-field={tinaField(item)} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-sans font-medium">
                    <span className="text-primary-navy">{item.label}</span>
                    <span className="text-accent-coral">{val}%</span>
                  </div>
                  <div className="w-full bg-[#E5EEF9]/50 rounded-full h-3.5 overflow-hidden">
                    <div
                      className="bg-accent-coral h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </Section>
  );
};

export const chartBlockSchema: Template = {
  name: "chartBlock",
  label: "Stats Chart",
  ui: {
    previewSrc: "/blocks/stats.png",
    defaultItem: {
      supertitle: "Treatment Effectiveness",
      title: "ผลลัพธ์การรักษาทางสถิติ",
      description: "ผลการสำรวจและประเมินผลความพึงพอใจหลังเข้ารับบริการโปรแกรมรักษาสิว",
      items: [
        { label: "รอยแดงและรอยดำจางลงชัดเจน", value: 92 },
        { label: "สิวอุดตันและสิวอักเสบลดลง", value: 88 },
        { label: "ผิวหน้าเรียบเนียนขึ้น", value: 85 },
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
      label: "Chart Items",
      name: "items",
      list: true,
      ui: {
        itemProps: (item) => ({ label: `${item?.label || "Stat Item"} (${item?.value || 0}%)` }),
      },
      fields: [
        {
          type: "string",
          label: "Label",
          name: "label",
        },
        {
          type: "number",
          label: "Percentage Value (0-100)",
          name: "value",
        },
      ],
    },
  ],
};
