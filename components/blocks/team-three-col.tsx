"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import Image from "next/image";
import { Section } from "../layout/section";

export const TeamThreeCol = ({ data }: { data: any }) => {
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
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.members &&
            data.members.map((member: any, i: number) => (
              <div
                key={i}
                data-tina-field={tinaField(member)}
                className="bg-white p-8 rounded-xl border border-light-gray-blue/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-center flex flex-col items-center"
              >
                {/* Rounded 1:1 portrait */}
                {member.imageUrl && (
                  <div className="relative size-36 mb-6 overflow-hidden rounded-full border-4 border-light-gray-blue/30">
                    <Image
                      src={member.imageUrl}
                      alt={member.name || "Doctor"}
                      fill
                      className="object-cover object-center"
                    />
                  </div>
                )}
                <h3
                  data-tina-field={tinaField(member, "name")}
                  className="font-sans text-xl font-medium text-primary-navy mb-1"
                >
                  {member.name}
                </h3>
                <span
                  data-tina-field={tinaField(member, "role")}
                  className="font-sans text-xs uppercase tracking-wider text-accent-coral font-semibold mb-4 block"
                >
                  {member.role}
                </span>
                <p
                  data-tina-field={tinaField(member, "description")}
                  className="font-mitr text-sm text-text-secondary font-light leading-relaxed max-w-xs"
                >
                  {member.description}
                </p>
              </div>
            ))}
        </div>
      </div>
    </Section>
  );
};

export const teamThreeColBlockSchema: Template = {
  name: "teamThreeCol",
  label: "Team 3-Col",
  ui: {
    previewSrc: "/blocks/testimonial.png",
    defaultItem: {
      supertitle: "Our Specialists",
      title: "พบแพทย์ผู้เชี่ยวชาญของเรา",
      members: [
        {
          name: "พญ. จุน เฮ คิม (Dr. Jun-Hae Kim)",
          role: "Dermatologist & Laser Specialist",
          description: "ผู้เชี่ยวชาญด้านเวชศาสตร์ผิวพรรณและการปรับรูปหน้า ประสบการณ์ศึกษาต่อด้านเลเซอร์ผิวหนังจากมหาวิทยาลัยแห่งชาติโซล ประเทศเกาหลีใต้",
          imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=300",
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
      label: "Members",
      name: "members",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.name || "Member" }),
      },
      fields: [
        {
          type: "string",
          label: "Name",
          name: "name",
        },
        {
          type: "string",
          label: "Role",
          name: "role",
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
          type: "image",
          label: "Portrait (1:1 Rounded Image)",
          name: "imageUrl",
        },
      ],
    },
  ],
};
