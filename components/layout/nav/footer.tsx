"use client";
import React from "react";
import Link from "next/link";
import { Icon } from "../../icon";
import { useLayout } from "../layout-context";

export const Footer = () => {
  const { globalSettings } = useLayout();
  const { header, footer } = globalSettings!;

  return (
    <footer className="bg-white border-t border-light-gray-blue/50 py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo and Brand Name */}
          <div className="flex items-center space-x-2 text-primary-navy">
            {header?.icon && (
              <div className="size-8 rounded-full bg-[#E5EEF9] flex items-center justify-center text-primary-navy">
                <Icon
                  parentColor={header.color!}
                  data={{
                    name: header.icon.name,
                    color: header.icon.color,
                    style: "float",
                  }}
                  className="size-4 text-primary-navy"
                />
              </div>
            )}
            <span className="font-sans text-lg font-bold tracking-tight text-primary-navy">
              {header?.name || "Dr. Jun Clinic"}
            </span>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6">
            {footer?.social?.map((link, index) => (
              <Link
                key={`${link!.icon?.name}${index}`}
                href={link!.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent-coral transition-colors duration-200"
              >
                <Icon
                  data={{ ...link!.icon, size: "small" }}
                  className="size-5 block"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Footer Bottom copyright and links */}
        <div className="mt-8 pt-8 border-t border-light-gray-blue/30 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mitr text-text-secondary font-light">
          <p>© {new Date().getFullYear()} {header?.name || "Dr. Jun Clinic"}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/cookie-policy" className="hover:text-primary-navy transition-colors">นโยบายคุกกี้</Link>
            <Link href="/privacy-policy" className="hover:text-primary-navy transition-colors">นโยบายความเป็นส่วนตัว</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

