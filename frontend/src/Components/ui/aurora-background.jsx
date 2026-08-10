import { cn } from "../../lib/utils";
import React from "react";

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}) => {
  return (
    <div
      className={cn(
        "relative flex flex-col h-full w-full bg-[var(--brand-surface)] text-slate-950 transition-bg",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={cn(
            `
          [--white-gradient:repeating-linear-gradient(100deg,#f5fbff_0%,#f5fbff_7%,transparent_10%,transparent_12%,#f5fbff_16%)]
          [--aurora:repeating-linear-gradient(100deg,#bae6fd_10%,#38bdf8_20%,#00baf2_30%,#0284c7_40%,#38bdf8_50%,#bae6fd_60%)]
          [background-image:var(--white-gradient),var(--aurora)]
          [background-size:300%,_200%]
          [background-position:50%_50%,50%_50%]
          filter blur-[20px]
          after:content-[""] after:absolute after:inset-0 
          after:[background-image:var(--white-gradient),var(--aurora)] 
          after:[background-size:200%,_100%] 
          after:animate-aurora after:[background-attachment:fixed] after:mix-blend-overlay
          absolute -inset-[10px] opacity-40 will-change-transform`,
            showRadialGradient &&
              `[mask-image:radial-gradient(ellipse_at_100%_0%,black_30%,transparent_80%)]`
          )}
        ></div>
      </div>
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
};
