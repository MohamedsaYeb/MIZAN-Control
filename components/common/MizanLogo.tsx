'use client';

import React from 'react';

interface MizanLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  inverted?: boolean;
}

export default function MizanLogo({ size = 'md', showSubtitle = true, inverted = false }: MizanLogoProps) {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-13 h-13',
    xl: 'w-16 h-16',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  return (
    <div className="flex items-center gap-3 select-none" id="mizan-brand-logo">
      {/* Signature Mizan Icon: Home + Wi-Fi balanced scale */}
      <div
        className={`${iconSizes[size]} rounded-[18px] flex items-center justify-center transition-transform hover:scale-105 shrink-0 ${
          inverted ? 'bg-[#151515] text-[#C8F24A]' : 'bg-[#C8F24A] text-[#151515]'
        } shadow-[0_2px_8px_rgba(200,242,74,0.35)]`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3/5 h-3/5"
        >
          {/* Home roof & base */}
          <path d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20v-9.5z" />
          {/* Wi-Fi wave arches */}
          <path d="M8.5 14.5a5 5 0 0 1 7 0" />
          <path d="M10.5 17a2.5 2.5 0 0 1 3 0" />
          <circle cx="12" cy="19" r="0.8" fill="currentColor" />
        </svg>
      </div>

      <div className="flex flex-col text-right">
        <div className="flex items-baseline gap-2">
          <span className={`font-bold tracking-tight text-[#151515] ${titleSizes[size]}`}>
            ميزان
          </span>
          <span className="font-wordmark text-xs font-extrabold tracking-wider text-[#151515] uppercase bg-[#E7F5C8] px-2 py-0.5 rounded-full border border-[#C8F24A]">
            Control
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[12px] text-[#777A72] font-medium leading-none mt-0.5">
            لوحة إدارة الإنترنت المنزلي
          </span>
        )}
      </div>
    </div>
  );
}
