"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { components } from "../mdx-components";
import { Icon } from "../icon";
import { iconSchema } from "../../tina/fields/icon";
import { Section } from "../layout/section";

export const ThreeColIconFeature = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-24 bg-[#F7F8FA]">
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
          {data.description && (
            <p
              data-tina-field={tinaField(data, "description")}
              className="font-mitr mt-4 text-text-secondary text-sm md:text-base font-light"
            >
              {data.description}
            </p>
          )}
        </div>

        {/* 3-Column Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.features &&
            data.features.map((feature: any, i: number) => (
              <div
                key={i}
                data-tina-field={tinaField(feature)}
                className="bg-white p-8 rounded-xl border border-light-gray-blue/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col items-start"
              >
                {/* 48px circular icon container with soft blue background */}
                {feature.icon && (
                  <div className="size-12 rounded-full bg-[#E5EEF9] flex items-center justify-center mb-6 text-primary-navy">
                    <Icon
                      data={{ size: "small", style: "float", ...feature.icon }}
                      className="size-6 text-primary-navy"
                    />
                  </div>
                )}
                <h3
                  data-tina-field={tinaField(feature, "title")}
                  className="font-sans text-xl font-medium text-primary-navy mb-3"
                >
                  {feature.title}
                </h3>
                <div
                  data-tina-field={tinaField(feature, "text")}
                  className="font-mitr text-sm text-text-secondary font-light leading-relaxed prose prose-sm max-w-none"
                >
                  {feature.text && (
                    <TinaMarkdown content={feature.text} components={components} />
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </Section>
  );
};

export const threeColIconFeatureBlockSchema: Template = {
  name: "threeColIconFeature",
  label: "3-Col Icon Feature Left Aligned",
  ui: {
    previewSrc: "/blocks/features.png",
    defaultItem: {
      supertitle: "Explore Our Treatments",
      title: "โปรแกรมการรักษายอดนิยม",
      description: "บริการดูแลรักษาสิวและฟื้นฟูสภาพผิวหน้าด้วยเทคนิคเฉพาะตัวของแพทย์เฉพาะทาง",
      features: [
        {
          title: "Acne Clear Program",
          text: {
            type: "root",
            children: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "โปรแกรมรักษาสิวครบวงจร ลดการอักเสบ ป้องกันการเกิดสิวใหม่ และลดรอยสิวอย่างมีประสิทธิภาพ",
                  },
                ],
              },
            ],
          },
          icon: {
            name: "BiCheckShield",
            color: "blue",
            style: "float",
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
      label: "Features",
      name: "features",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || "Feature" }),
      },
      fields: [
        iconSchema as any,
        {
          type: "string",
          label: "Title",
          name: "title",
        },
        {
          type: "rich-text",
          label: "Text Content (Thai)",
          name: "text",
        },
      ],
    },
  ],
};
