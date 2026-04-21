import * as React from "react";
import { cn } from "@/lib/utils";
import * as motion from "framer-motion/client";

interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionTitle({
  title,
  subtitle,
  align = "center",
  className,
  ...props
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "flex flex-col mb-12",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
      {...props}
    >
      {subtitle && (
        <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="h-1 w-20 bg-accent mt-6 rounded-full" />
    </div>
  );
}
