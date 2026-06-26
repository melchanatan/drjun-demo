"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { Section } from "../layout/section";

export const MapWide = ({ data }: { data: any }) => {
  return (
    <Section className="py-16 md:py-20 bg-[#F7F8FA]">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        {/* Section Title */}
        {data.title && (
          <h2
            data-tina-field={tinaField(data, "title")}
            className="font-sans text-3xl font-light tracking-tight text-primary-navy md:text-4xl lg:text-5xl leading-tight mb-8 text-center"
          >
            {data.title}
          </h2>
        )}

        {/* Map Frame */}
        <div className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden border border-light-gray-blue shadow-sm bg-white">
          <iframe
            src={data.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.7678385208447!2d100.5284351!3d13.7324838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQzJzU3LjAiTiAxMDDCsDMxJzQyLjQiRQ!5e0!3m2!1sth!2sth!4v1700000000000"}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
            className="filter grayscale-[15%] contrast-[105%]"
          />
        </div>

        {/* Address Details card underneath */}
        {data.address && (
          <div className="mt-8 bg-white p-6 md:p-8 rounded-xl border border-light-gray-blue/50 shadow-xs max-w-xl mx-auto text-center">
            <h4 className="font-sans text-lg font-semibold text-primary-navy mb-2">ที่ตั้งสาขาคลินิก</h4>
            <p
              data-tina-field={tinaField(data, "address")}
              className="font-mitr text-sm text-text-secondary font-light leading-relaxed"
            >
              {data.address}
            </p>
          </div>
        )}
      </div>
    </Section>
  );
};

export const mapWideBlockSchema: Template = {
  name: "mapWide",
  label: "Map Wide",
  ui: {
    previewSrc: "/blocks/stats.png",
    defaultItem: {
      title: "ที่ตั้งคลินิกของเรา",
      address: "123/45 ถนนพระราม 4 แขวงปทุมวัน เขตปทุมวัน กรุงเทพมหานคร 10330 (มีที่จอดรถส่วนตัวให้บริการฟรี)",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.7678385208447!2d100.5284351!3d13.7324838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQzJzU3LjAiTiAxMDDCsDMxJzQyLjQiRQ!5e0!3m2!1sth!2sth!4v1700000000000",
    },
  },
  fields: [
    {
      type: "string",
      label: "Section Title",
      name: "title",
    },
    {
      type: "string",
      label: "Address Details (Thai)",
      name: "address",
      ui: {
        component: "textarea",
      },
    },
    {
      type: "string",
      label: "Google Maps Embed URL (Iframe src)",
      name: "mapUrl",
    },
  ],
};
