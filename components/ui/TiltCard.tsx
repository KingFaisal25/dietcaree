"use client";

import React, { useRef } from "react";

type TiltCardProps = {
  className?: string;
  children: React.ReactNode;
};

export function TiltCard({ className = "", children }: TiltCardProps) {
  return (
    <div
      data-depth=""
      className={`elev-3d reduced-motion-safe ${className}`}
      
      
    >
      {children}
    </div>
  );
}

