"use client";

import React from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { Section } from "../layout/section";

export const TableSpreadsheet = ({ data }: { data: any }) => {
  const headers = data.headers || ["Treatment", "Details", "Price", "Sessions"];
  const rows = data.rows || [];

  return (
    <Section className="py-16 md:py-24 bg-[#F7F8FA]">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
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

        {/* Table Container */}
        <div className="overflow-x-auto bg-white rounded-xl border border-light-gray-blue/50 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-gray-blue/50 bg-[#E5EEF9]/30">
                {headers.map((header: string, idx: number) => (
                  <th
                    key={idx}
                    className="font-sans text-sm font-semibold text-primary-navy px-6 py-4 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-light-gray-blue/40 font-mitr text-sm font-light text-text-secondary">
              {rows.map((row: any, rowIdx: number) => (
                <tr
                  key={rowIdx}
                  className="hover:bg-[#F7F8FA]/50 transition duration-150"
                  data-tina-field={tinaField(row)}
                >
                  <td className="px-6 py-4 font-semibold text-primary-navy">{row.col1}</td>
                  <td className="px-6 py-4">{row.col2}</td>
                  <td className="px-6 py-4 text-accent-coral font-semibold">{row.col3}</td>
                  <td className="px-6 py-4">{row.col4}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
};

export const tableSpreadsheetBlockSchema: Template = {
  name: "tableSpreadsheet",
  label: "Table Spreadsheet",
  ui: {
    previewSrc: "/blocks/stats.png",
    defaultItem: {
      supertitle: "Treatment Options",
      title: "ตารางเปรียบเทียบโปรแกรมการรักษาสิว",
      headers: ["โปรแกรมการรักษา", "รายละเอียดและจุดเด่น", "ราคาเริ่มต้น", "จำนวนครั้ง"],
      rows: [
        {
          col1: "Acne Clear Basic",
          col2: "กดสิว มาส์กหน้าใส และยาลดการอักเสบ",
          col3: "฿990",
          col4: "1 ครั้ง",
        },
        {
          col1: "Acne Clear Plus",
          col2: "Basic + เลเซอร์ลดรอยแดงสิวเกาหลี 1,500 ช็อต",
          col3: "฿2,500",
          col4: "1 ครั้ง",
        },
        {
          col1: "Acne Perfect Program",
          col2: "รักษาสิวอักเสบ + ทรีตเมนต์บำรุงลึก + เลเซอร์ 5 ครั้ง",
          col3: "฿9,900",
          col4: "คอร์ส 5 ครั้ง",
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
      label: "Headers (4 Columns max)",
      name: "headers",
      list: true,
    },
    {
      type: "object",
      label: "Rows",
      name: "rows",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.col1 || "Row" }),
      },
      fields: [
        {
          type: "string",
          label: "Column 1 (Treatment Name)",
          name: "col1",
        },
        {
          type: "string",
          label: "Column 2 (Details)",
          name: "col2",
        },
        {
          type: "string",
          label: "Column 3 (Price)",
          name: "col3",
        },
        {
          type: "string",
          label: "Column 4 (Sessions/Duration)",
          name: "col4",
        },
      ],
    },
  ],
};
