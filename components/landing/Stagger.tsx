"use client";

import { Children, type CSSProperties, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

interface StaggerProps {
  children: ReactNode;
  /** Delay added per child, in ms. */
  step?: number;
  /** Delay before the first child, in ms. */
  delay?: number;
  className?: string;
  itemClassName?: string;
  as?: "div" | "ul" | "ol";
}

/** One observer for the group; each child fades up with an incremental delay (80ms by default). */
export default function Stagger({ children, step = 80, delay = 0, className, itemClassName, as: Tag = "div" }: StaggerProps) {
  const { ref, state } = useInView<HTMLDivElement>();
  const Item = Tag === "div" ? "div" : "li";

  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {Children.toArray(children).map((child, index) => (
        <Item
          key={index}
          data-reveal={state}
          className={itemClassName}
          style={{ "--reveal-delay": `${delay + index * step}ms` } as CSSProperties}
        >
          {child}
        </Item>
      ))}
    </Tag>
  );
}
