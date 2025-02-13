import type React from "react"
import { cn } from "@/lib/utils"

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode
}

export function Heading({ children, className, ...props }: HeadingProps) {
  return (
    <h2 className={cn("text-3xl font-bold text-center", className)} {...props}>
      {children}
    </h2>
  )
}

