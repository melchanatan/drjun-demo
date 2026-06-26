"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import Image from "next/image";
import Link from "next/link";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { components } from "../mdx-components";
import { Section } from "../layout/section";

export const TextButtonLeftImageRight = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          {/* Left Column: Text & Button */}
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
              className="font-mitr text-base font-light text-text-secondary leading-relaxed space-y-6 prose prose-navy max-w-none mb-8"
            >
              {data.body && (
                <TinaMarkdown content={data.body} components={components} />
              )}
            </div>
            {data.buttonLabel && (
              <div data-tina-field={tinaField(data, "buttonLabel")}>
                <Link
                  href={data.buttonLink || "#"}
                  className="font-sans inline-flex items-center justify-center rounded-full bg-accent-coral text-white hover:bg-accent-coral/95 transition-all duration-300 hover:scale-102 hover:shadow-lg active:scale-98 h-12 lg:h-14 px-8 text-base font-medium self-start"
                >
                  {data.buttonLabel}
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Image */}
          <div className="md:col-span-5 relative aspect-4/5 w-full bg-light-gray-blue rounded-xl overflow-hidden shadow-sm">
            <Image
              src={data.imageUrl || "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600"}
              alt={data.title || "Editorial Treatment Image"}
              fill
              className="object-cover object-center"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export const textButtonLeftImageRightBlockSchema: Template = {
  name: "textButtonLeftImageRight",
  label: "Text Button Left Image Right",
  ui: {
    previewSrc: "/blocks/hero.png",
    defaultItem: {
      supertitle: "Body Contouring",
      title: "ปรับสัดส่วนและสลายไขมันอย่างปลอดภัย",
      body: {
        type: "root",
        children: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "คืนความมั่นใจให้รูปร่างด้วยโปรแกรมสลายไขมันสะสมส่วนเกินด้วยนวัตกรรมเครื่องสลายไขมันนำเข้าจากประเทศเกาหลีใต้ ดูแลอย่างปลอดภัยโดยแพทย์ผู้เชี่ยวชาญ",
              },
            ],
          },
        ],
      },
      imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600",
      buttonLabel: "จองบริการสลายไขมัน",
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
      type: "rich-text",
      label: "Body Text (Thai)",
      name: "body",
    },
    {
      type: "image",
      label: "Right Image (4:5 / 1:1)",
      name: "imageUrl",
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
