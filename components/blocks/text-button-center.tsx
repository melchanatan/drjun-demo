"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import Link from "next/link";
import { Section } from "../layout/section";

export const TextButtonCenter = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-24 bg-white">
      <div 
        className="mx-auto max-w-[800px] text-center" 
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
            className="font-sans text-3xl font-light tracking-tight text-primary-navy md:text-4xl lg:text-5xl leading-tight mb-4"
          >
            {data.title}
          </h2>
        )}
        {data.description && (
          <p
            data-tina-field={tinaField(data, "description")}
            className="font-mitr text-base font-light text-text-secondary leading-relaxed mb-8 max-w-xl mx-auto"
          >
            {data.description}
          </p>
        )}
        {data.buttonLabel && (
          <div data-tina-field={tinaField(data, "buttonLabel")}>
            <Link
              href={data.buttonLink || "#"}
              className="font-sans inline-flex items-center justify-center rounded-full bg-accent-coral text-white hover:bg-accent-coral/95 transition-all duration-300 hover:scale-102 hover:shadow-lg active:scale-98 h-12 lg:h-14 px-8 text-base font-medium"
            >
              {data.buttonLabel}
            </Link>
          </div>
        )}
      </div>
    </Section>
  );
};

export const textButtonCenterBlockSchema: Template = {
  name: "textButtonCenter",
  label: "Text Button Center",
  ui: {
    previewSrc: "/blocks/call-to-action.png",
    defaultItem: {
      supertitle: "Start Your Journey",
      title: "ให้เราดูแลสุขภาพผิวของคุณตั้งแต่วันนี้",
      description: "จองคิวปรึกษาแพทย์เฉพาะทางเพื่อประเมินวิเคราะห์สภาพผิวฟรี ไม่มีค่าใช้จ่ายเพิ่มเติม",
      buttonLabel: "จองเวลาเข้ารับบริการ",
      buttonLink: "/contact-us",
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
      label: "Description (Thai)",
      name: "description",
      ui: {
        component: "textarea",
      },
    },
    {
      type: "string",
      label: "Button Label",
      name: "buttonLabel",
    },
    {
      type: "string",
      label: "Button Link",
      name: "buttonLink",
    },
  ],
};
