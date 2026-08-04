import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import ScrollReveal from "@/components/ScrollReveal";

interface SectionTitleProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
  light?: boolean; // 浅色背景模式下使用
}

/**
 * 章节标题组件 - 含小标签 / 主标题 / 副标题
 */
export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  light = false,
}: SectionTitleProps) {
  return (
    <ScrollReveal
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-5",
            align === "center" && "flex justify-center"
          )}
        >
          <span className="eyebrow">{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          "font-zhSerif text-display-3 font-bold",
          light ? "text-ink-900" : "text-ink-50"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed lg:text-lg",
            light ? "text-ink-400" : "text-ink-200"
          )}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
