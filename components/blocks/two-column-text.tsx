"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { components } from "../mdx-components";
import { Section } from "../layout/section";

export const TwoColText = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          {/* Left Column: Headings */}
          <div className="md:col-span-5 flex flex-col justify-start">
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

          {/* Right Column: Rich Text Content */}
          <div 
            data-tina-field={tinaField(data, "body")}
            className="md:col-span-7 font-mitr text-base font-light text-text-secondary leading-relaxed space-y-6 prose prose-navy max-w-none"
          >
            {data.body && (
              <TinaMarkdown content={data.body} components={components} />
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};

export const twoColTextBlockSchema: Template = {
  name: "twoColText",
  label: "Two Column Text",
  ui: {
    previewSrc: "/blocks/content.png",
    defaultItem: {
      supertitle: "Personalized Care",
      title: "ดูแลอย่างตรงจุดและออกแบบเฉพาะบุคคลเพื่อผลลัพธ์ที่ดีที่สุด",
      body: {
        type: "root",
        children: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "ที่ AESTHETIQUE เราเชื่อว่าสภาพผิวของแต่ละบุคคลมีความเป็นเอกลักษณ์เฉพาะตัว ทีมแพทย์ผู้เชี่ยวชาญจึงวิเคราะห์และประเมินสภาพผิวอย่างละเอียดเพื่อให้ได้แนวทางการรักษาที่เหมาะสมที่สุด เพื่อรักษาปัญหาผิวอย่างตรงจุดและมีประสิทธิภาพสูงสุด",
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
      label: "Body Content (Thai text)",
      name: "body",
    },
  ],
};
