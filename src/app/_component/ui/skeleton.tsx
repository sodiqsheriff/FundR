// src/app/_component/ui/skeleton.tsx
"use client";

import { cn } from "@/libs/utils";


export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse bg-gray-200 dark:bg-gray-700",
        className
      )}
      {...props}
    />
  );
}