"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { components } from "../mdx-components";
import { Section } from "../layout/section";

export const TextWide = ({ data }: { data: any }) => {
  const isCenter = data.align === "center";

  return (
    <Section className="py-16 md:py-24 bg-white">
      <div 
        className={`mx-auto max-w-[800px] ${isCenter ? "text-center" : "text-left"}`}
        data-tina-field={tinaField(data)}
      >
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
            className="font-sans text-3xl font-light tracking-tight text-primary-navy md:text-4xl lg:text-5xl leading-tight mb-8"
          >
            {data.title}
          </h2>
        )}
        <div
          data-tina-field={tinaField(data, "body")}
          className={`font-mitr text-base font-light text-text-secondary leading-relaxed space-y-6 prose prose-navy max-w-none ${
            isCenter ? "mx-auto text-center" : "text-left"
          }`}
        >
          {data.body && (
            <TinaMarkdown content={data.body} components={components} />
          )}
        </div>
      </div>
    </Section>
  );
};

export const textWideBlockSchema: Template = {
  name: "textWide",
  label: "Text Wide",
  ui: {
    previewSrc: "/blocks/content.png",
    defaultItem: {
      align: "center",
      supertitle: "Our Mission",
      title: "ความมุ่งมั่นและความเป็นเลิศด้านสุขภาพผิว",
      body: {
        type: "root",
        children: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "เรามุ่งเน้นการให้บริการรักษาและดูแลผิวพรรณด้วยมาตรฐานทางการแพทย์ระดับสากล โดยคัดเลือกเทคโนโลยีและนวัตกรรมที่มีผลการศึกษาทางการแพทย์รองรับ เพื่อให้มั่นใจในความปลอดภัยและประสิทธิภาพการรักษาที่ดีที่สุดแก่ผู้รับบริการทุกท่าน",
              },
            ],
          },
        ],
      },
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
      type: "rich-text",
      label: "Body Content (Thai)",
      name: "body",
    },
    {
      type: "string",
      label: "Alignment",
      name: "align",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
      ],
    },
  ],
};
