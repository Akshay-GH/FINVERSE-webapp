import React from "react";
import { cn } from "../../lib/utils";

export function DotBackground({ children, className }) {
  return (
    <div
      className={cn(
        "min-h-screen w-full bg-[var(--brand-surface)] relative",
        className
      )}
      style={{
        backgroundImage: `radial-gradient(rgba(15, 23, 42, 0.15) 1.5px, transparent 1.5px)`,
        backgroundSize: "24px 24px",
      }}
    >
      {/* Radial gradient mask to fade dots towards edges */}
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-[var(--brand-surface)] [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black_80%)]"></div>
      
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
}
