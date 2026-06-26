"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

export const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Show banner after a brief delay
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-50 bg-white/95 backdrop-blur-md p-6 rounded-xl border border-light-gray-blue shadow-xl"
        >
          <div className="flex flex-col gap-4 font-mitr font-light">
            <h4 className="font-sans font-semibold text-primary-navy text-sm">การใช้งานคุกกี้ (Cookie Policy)</h4>
            <p className="text-xs text-text-secondary leading-relaxed">
              เราใช้คุกกี้เพื่อมอบประสบการณ์การใช้งานบนเว็บไซต์ที่ดีที่สุดให้แก่คุณ คุณสามารถศึกษารายละเอียดเพิ่มเติมได้ที่{" "}
              <Link href="/cookie-policy" className="text-accent-coral underline hover:text-accent-coral/80 font-medium">
                นโยบายคุกกี้
              </Link>
            </p>
            <div className="flex gap-3 justify-end mt-2 font-sans font-semibold">
              <button
                onClick={handleDecline}
                className="text-xs h-10 px-4 rounded-full border border-light-gray-blue text-text-secondary hover:bg-black/5 transition duration-200"
              >
                ปฏิเสธทั้งหมด
              </button>
              <button
                onClick={handleAccept}
                className="text-xs h-10 px-5 rounded-full bg-accent-coral text-white hover:bg-accent-coral/95 transition duration-200 shadow-sm"
              >
                ยอมรับทั้งหมด
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
