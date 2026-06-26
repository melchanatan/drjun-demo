"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import Image from "next/image";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { components } from "../mdx-components";
import { Section } from "../layout/section";

export const ImageLeftTextRight = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-24 bg-[#F7F8FA]">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          {/* Left Column: Image */}
          <div className="md:col-span-5 relative aspect-4/5 w-full bg-light-gray-blue rounded-xl overflow-hidden shadow-sm">
            <Image
              src={data.imageUrl || "https://images.unsplash.com/photo-1522337360788-8b13edd793be?q=80&w=600"}
              alt={data.title || "Treatment Results"}
              fill
              className="object-cover object-center"
              loading="lazy"
            />
          </div>

          {/* Right Column: Text */}
          <div className="md:col-span-7 flex flex-col justify-center">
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
                className="font-sans text-3xl font-light tracking-tight text-primary-navy md:text-4xl lg:text-5xl leading-tight mb-6"
              >
                {data.title}
              </h2>
            )}
            <div
              data-tina-field={tinaField(data, "body")}
              className="font-mitr text-base font-light text-text-secondary leading-relaxed space-y-6 prose prose-navy max-w-none"
            >
              {data.body && (
                <TinaMarkdown content={data.body} components={components} />
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export const imageLeftTextRightBlockSchema: Template = {
  name: "imageLeftTextRight",
  label: "Image Left Text Right",
  ui: {
    previewSrc: "/blocks/hero.png",
    defaultItem: {
      supertitle: "Results",
      title: "ผลลัพธ์หลังรับการบริการรักษาอย่างต่อเนื่อง",
      body: {
        type: "root",
        children: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "รอยดำรอยแดงจากปัญหาสิวแลดูจางลงอย่างชัดเจน สภาพผิวได้รับการฟื้นฟูให้เรียบเนียนขึ้นด้วยเทคโนโลยีเลเซอร์ที่ปลอดภัย ดูแลโดยทีมแพทย์ผิวหนังผู้มีประสบการณ์",
              },
            ],
          },
        ],
      },
      imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13edd793be?q=80&w=600",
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
      label: "Body Text (Thai)",
      name: "body",
    },
    {
      type: "image",
      label: "Left Image",
      name: "imageUrl",
    },
  ],
};
