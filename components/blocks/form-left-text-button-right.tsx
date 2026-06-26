"use client";

import React, { useState } from "react";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { components } from "../mdx-components";
import { Section } from "../layout/section";

export const FormLeftTextButtonRight = ({ data }: { data: any }) => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "กรุณากรอกชื่อ-นามสกุล";
    if (!formData.email.trim()) {
      newErrors.email = "กรุณากรอกอีเมล";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "กรุณากรอกเบอร์โทรศัพท์";
    } else if (!/^[0-9]{9,10}$/.test(formData.phone.replace(/[-]/g, ""))) {
      newErrors.phone = "รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง";
    }
    if (!formData.message.trim()) newErrors.message = "กรุณากรอกข้อความ";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: string) => {
    // Basic inline validation on blur
    validate();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  return (
    <Section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[1200px]" data-tina-field={tinaField(data)}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          
          {/* Left Column: Form */}
          <div className="md:col-span-7 bg-[#F7F8FA] p-8 rounded-xl border border-light-gray-blue/50 shadow-sm">
            <h3 className="font-sans text-2xl font-medium text-primary-navy mb-6">
              นัดหมายหรือส่งคำถามถึงเรา
            </h3>

            {status === "success" ? (
              <div className="bg-[#E5EEF9] text-primary-navy p-6 rounded-lg text-center font-mitr font-light">
                <p className="text-lg font-semibold mb-2">✓ ส่งคำขอเรียบร้อยแล้ว</p>
                <p className="text-sm text-text-secondary">เจ้าหน้าที่คลินิกจะติดต่อกลับเพื่อยืนยันคิวโดยเร็วที่สุด</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 font-sans text-xs underline font-semibold text-accent-coral uppercase tracking-wider"
                >
                  ส่งข้อความใหม่
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-mitr font-light">
                {/* Name */}
                <div>
                  <label className="block text-sm text-primary-navy font-semibold mb-2" htmlFor="name">
                    ชื่อ-นามสกุล
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onBlur={() => handleBlur("name")}
                    className={`w-full h-11 px-4 text-base bg-white border rounded-md outline-none transition-all focus:ring-2 ${
                      errors.name ? "border-accent-coral focus:ring-accent-coral/20" : "border-light-gray-blue focus:ring-primary-navy/20"
                    }`}
                    placeholder="กรุณากรอกชื่อ-นามสกุล"
                  />
                  {errors.name && <p className="text-xs text-accent-coral mt-1.5">{errors.name}</p>}
                </div>

                {/* Email & Phone side-by-side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-primary-navy font-semibold mb-2" htmlFor="email">
                      อีเมล
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onBlur={() => handleBlur("email")}
                      className={`w-full h-11 px-4 text-base bg-white border rounded-md outline-none transition-all focus:ring-2 ${
                        errors.email ? "border-accent-coral focus:ring-accent-coral/20" : "border-light-gray-blue focus:ring-primary-navy/20"
                      }`}
                      placeholder="example@mail.com"
                    />
                    {errors.email && <p className="text-xs text-accent-coral mt-1.5">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm text-primary-navy font-semibold mb-2" htmlFor="phone">
                      เบอร์โทรศัพท์
                    </label>
                    <input
                      type="text"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      onBlur={() => handleBlur("phone")}
                      className={`w-full h-11 px-4 text-base bg-white border rounded-md outline-none transition-all focus:ring-2 ${
                        errors.phone ? "border-accent-coral focus:ring-accent-coral/20" : "border-light-gray-blue focus:ring-primary-navy/20"
                      }`}
                      placeholder="08X-XXX-XXXX"
                    />
                    {errors.phone && <p className="text-xs text-accent-coral mt-1.5">{errors.phone}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm text-primary-navy font-semibold mb-2" htmlFor="message">
                    อาการเบื้องต้นหรือความต้องการของคุณ
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onBlur={() => handleBlur("message")}
                    className={`w-full p-4 text-base bg-white border rounded-md outline-none transition-all focus:ring-2 ${
                      errors.message ? "border-accent-coral focus:ring-accent-coral/20" : "border-light-gray-blue focus:ring-primary-navy/20"
                    }`}
                    placeholder="กรอกรายละเอียดโปรแกรมที่คุณต้องการเข้ารับการรักษากรณีจองคิวแพทย์"
                  />
                  {errors.message && <p className="text-xs text-accent-coral mt-1.5">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="font-sans inline-flex w-full items-center justify-center rounded-full bg-accent-coral text-white hover:bg-accent-coral/95 transition-all duration-300 hover:scale-102 hover:shadow-lg active:scale-98 h-12 lg:h-14 text-base font-semibold disabled:opacity-50"
                >
                  {status === "loading" ? "กำลังส่งคำขอ..." : "ส่งข้อมูลและจองเวลา"}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details / Text */}
          <div className="md:col-span-5 flex flex-col justify-center py-6">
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

            {/* Additional info / details */}
            {data.rightTitle && (
              <div className="border-t border-light-gray-blue/50 pt-6">
                <h4 className="font-sans text-lg font-semibold text-primary-navy mb-3">
                  {data.rightTitle}
                </h4>
                <div className="font-mitr text-sm text-text-secondary font-light space-y-2">
                  {data.rightText && (
                    <TinaMarkdown content={data.rightText} components={components} />
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </Section>
  );
};

export const formLeftTextButtonRightBlockSchema: Template = {
  name: "formLeftTextButtonRight",
  label: "Form Left Text Button Right",
  ui: {
    previewSrc: "/blocks/call-to-action.png",
    defaultItem: {
      supertitle: "Contact Us",
      title: "ติดต่อสอบถามและนัดหมายแพทย์",
      body: {
        type: "root",
        children: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "เจ้าหน้าที่คลินิกยินดีตอบทุกคำถามและให้ข้อมูลตารางแพทย์เข้าคลินิก คุณสามารถนัดหมายเวลาล่วงหน้าเพื่อลดระยะเวลารอคิวได้ค่ะ",
              },
            ],
          },
        ],
      },
      rightTitle: "AESTHETIQUE CLINIC",
      rightText: {
        type: "root",
        children: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "เวลาทำการ: เปิดให้บริการทุกวัน เวลา 11:00 น. - 20:00 น.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "โทร: 02-XXX-XXXX | Line: @aesthetique",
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
      label: "Left Column Body (Thai)",
      name: "body",
    },
    {
      type: "string",
      label: "Right Column Box Title",
      name: "rightTitle",
    },
    {
      type: "rich-text",
      label: "Right Column Box Text",
      name: "rightText",
    },
  ],
};
