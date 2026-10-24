import React from "react";
import Image from "next/image";

interface LogoProps {
  light?: boolean;
  className?: string;
  showText?: boolean;
}

export default function Logo({
  light = false,
  className = "",
  showText = true,
}: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Company Logo Mark */}
      <div className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0">
        <Image
          src="/logo.png"
          alt="Fairtrade Contracting Trading and Services"
          fill
          priority
          sizes="(max-width: 640px) 44px, 48px"
          className="object-contain"
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-black tracking-tight text-xl sm:text-2xl font-sans ${
              light ? "text-white" : "text-[#0b1a32]"
            }`}
            style={{ letterSpacing: "0.02em" }}
          >
            FAIRTRADE
          </span>
          <span
            className={`text-[8.5px] sm:text-[9.5px] font-extrabold tracking-wider mt-0.5 ${
              light ? "text-slate-300" : "text-[#0b1a32]"
            }`}
            style={{ letterSpacing: "0.11em" }}
          >
            CONTRACTING TRADING AND SERVICES
          </span>
          <span
            className={`text-[10px] sm:text-[11px] font-bold mt-0.5 tracking-normal ${
              light ? "text-sky-300" : "text-[#0b1a32]"
            }`}
            dir="rtl"
          >
            التجارة العادلة للمقاولات والتجارة والخدمات
          </span>
        </div>
      )}
    </div>
  );
}

