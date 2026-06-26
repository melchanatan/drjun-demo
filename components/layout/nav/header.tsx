"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "../../icon";
import { useLayout } from "../layout-context";
import { Menu, X } from "lucide-react";

export const Header = () => {
  const { globalSettings } = useLayout();
  const header = globalSettings!.header!;
  const [menuState, setMenuState] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full h-20 bg-white/85 backdrop-blur-md border-b border-light-gray-blue/40">
      <nav className="mx-auto max-w-[1200px] h-full px-6 flex items-center justify-between">
        {/* Logo and Brand */}
        <Link
          href="/"
          aria-label="home"
          className="flex items-center space-x-2.5 text-primary-navy group"
        >
          {header.icon && (
            <div className="size-9 rounded-full bg-[#E5EEF9] flex items-center justify-center text-primary-navy group-hover:scale-105 transition duration-300">
              <Icon
                parentColor={header.color!}
                data={{
                  name: header.icon.name,
                  color: header.icon.color,
                  style: "float",
                }}
                className="size-5 text-primary-navy"
              />
            </div>
          )}
          <span className="font-sans text-xl font-bold tracking-tight text-primary-navy">
            {header.name || "Dr. Jun Clinic"}
          </span>
        </Link>

        {/* Center/Right Navigation links for Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex gap-8 text-sm font-sans font-medium text-text-secondary">
            {header.nav!.map((item, index) => (
              <li key={index}>
                <Link
                  href={item!.href!}
                  className="hover:text-primary-navy transition duration-150 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-accent-coral after:transition-all after:duration-200"
                >
                  {item!.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <Link
            href="/contact-us"
            className="font-sans inline-flex items-center justify-center rounded-full bg-accent-coral text-white hover:bg-accent-coral/95 transition-all duration-300 hover:scale-102 hover:shadow-md active:scale-98 h-11 px-6 text-sm font-semibold shadow-xs"
          >
            จองคิวแพทย์
          </Link>
        </div>

        {/* Mobile Hamburger menu */}
        <button
          onClick={() => setMenuState(!menuState)}
          aria-label={menuState ? "Close Menu" : "Open Menu"}
          className="relative z-50 block lg:hidden p-2 text-primary-navy"
        >
          {menuState ? <X className="size-6 animate-in fade-in zoom-in-50 duration-200" /> : <Menu className="size-6" />}
        </button>

        {/* Mobile Slide-out Menu Overlay */}
        {menuState && (
          <div className="fixed inset-x-0 top-20 bg-white/95 backdrop-blur-lg border-b border-light-gray-blue/50 shadow-lg p-8 animate-in slide-in-from-top duration-300 lg:hidden z-40">
            <ul className="flex flex-col gap-6 text-lg font-sans font-medium text-text-secondary">
              {header.nav!.map((item, index) => (
                <li key={index} onClick={() => setMenuState(false)}>
                  <Link href={item!.href!} className="hover:text-primary-navy block py-2">
                    {item!.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4 border-t border-light-gray-blue/50" onClick={() => setMenuState(false)}>
                <Link
                  href="/contact-us"
                  className="font-sans flex w-full items-center justify-center rounded-full bg-accent-coral text-white hover:bg-accent-coral/95 transition duration-300 h-12 text-base font-semibold shadow-xs"
                >
                  จองคิวแพทย์
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

