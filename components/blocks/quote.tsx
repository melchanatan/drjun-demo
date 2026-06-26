"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import Image from "next/image";
import { Section } from "../layout/section";

export const QuoteBlock = ({ data }: { data: any }) => {
  return (
    <Section className="py-20 md:py-28 bg-[#F7F8FA]">
      <div 
        className="mx-auto max-w-[800px] text-center flex flex-col items-center" 
        data-tina-field={tinaField(data)}
      >
        {/* Large Decorative Serif Quotation Mark */}
        <span className="font-serif text-8xl text-accent-coral/20 select-none leading-none -mb-6">“</span>

        <blockquote className="font-mitr text-2xl md:text-3xl font-light text-primary-navy leading-relaxed mb-10 max-w-2xl">
          <p data-tina-field={tinaField(data, "quote")}>
            {data.quote || "ไม่มีความรู้สึกกังวลอีกเลยหลังจากมารักษาสิวที่นี่ ผิวเรียบเนียนขึ้นเยอะมากค่ะ"}
          </p>
        </blockquote>

        {/* Client Profile */}
        <div className="flex flex-col items-center">
          {data.avatar && (
            <div className="relative size-16 mb-4 overflow-hidden rounded-full border border-light-gray-blue">
              <Image
                src={data.avatar}
                alt={data.author || "Client Avatar"}
                fill
                className="object-cover object-center"
                loading="lazy"
              />
            </div>
          )}
          <h4 
            data-tina-field={tinaField(data, "author")}
            className="font-sans text-base font-semibold text-primary-navy mb-0.5"
          >
            {data.author || "คุณชนกนาถ (Client)"}
          </h4>
          <span 
            data-tina-field={tinaField(data, "role")}
            className="font-sans text-xs text-text-secondary uppercase tracking-wider"
          >
            {data.role || "รักษาปัญหาสิวอุดตันต่อเนื่อง 3 เดือน"}
          </span>
        </div>
      </div>
    </Section>
  );
};

export const quoteBlockSchema: Template = {
  name: "quote",
  label: "Quote Testimonial",
  ui: {
    previewSrc: "/blocks/testimonial.png",
    defaultItem: {
      quote: "ประทับใจผลลัพธ์การรักษาสิวและบริการของที่นี่มากค่ะ แพทย์ดูแลอย่างละเอียด แนะนำตรงจุด ไม่เลี้ยงไข้เลยค่ะ",
      author: "คุณชลลดา กิตติยากร",
      role: "ผู้เข้ารับบริการจริงโปรแกรม Acne Perfect 3 เดือน",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150",
    },
  },
  fields: [
    {
      type: "string",
      label: "Quote Text (Thai)",
      name: "quote",
      ui: {
        component: "textarea",
      },
    },
    {
      type: "string",
      label: "Author Name",
      name: "author",
    },
    {
      type: "string",
      label: "Role/Citation",
      name: "role",
    },
    {
      type: "image",
      label: "Author Avatar (1:1 Rounded)",
      name: "avatar",
    },
  ],
};
