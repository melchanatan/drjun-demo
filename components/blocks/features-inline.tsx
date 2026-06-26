"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { Icon } from "../icon";
import { iconSchema } from "../../tina/fields/icon";
import { Section } from "../layout/section";

export const FeaturesInline = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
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

        {/* Inline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-16 md:gap-y-12">
          {data.items &&
            data.items.map((item: any, i: number) => (
              <div
                key={i}
                data-tina-field={tinaField(item)}
                className="flex items-start gap-4 p-4 hover:bg-[#F7F8FA] rounded-xl transition duration-200"
              >
                {/* 48px container with soft blue background */}
                {item.icon && (
                  <div className="size-12 shrink-0 rounded-full bg-[#E5EEF9] flex items-center justify-center text-primary-navy">
                    <Icon
                      data={{ size: "small", style: "float", ...item.icon }}
                      className="size-6 text-primary-navy"
                    />
                  </div>
                )}
                <div>
                  <h3
                    data-tina-field={tinaField(item, "title")}
                    className="font-sans text-lg font-medium text-primary-navy mb-1"
                  >
                    {item.title}
                  </h3>
                  <p
                    data-tina-field={tinaField(item, "description")}
                    className="font-mitr text-sm text-text-secondary font-light leading-relaxed"
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </Section>
  );
};

export const featuresInlineBlockSchema: Template = {
  name: "featuresInline",
  label: "Features Inline",
  ui: {
    previewSrc: "/blocks/features.png",
    defaultItem: {
      supertitle: "Our Commitments",
      title: "ความมุ่งมั่นเพื่อความมั่นใจในทุกการบริการ",
      items: [
        {
          title: "ปลอดภัยและได้มาตรฐาน",
          description: "ตัวยา เครื่องมือแพทย์ทุกชิ้นได้รับมาตรฐาน อย. ไทย และ อย. เกาหลีใต้ มั่นใจได้ในความปลอดภัยสูงสุด",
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
      type: "object",
      label: "Items",
      name: "items",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || "Item" }),
      },
      fields: [
        iconSchema as any,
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
      ],
    },
  ],
};
