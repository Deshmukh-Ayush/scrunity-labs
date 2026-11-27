import { cn } from 'cn';
import React from 'react'

export const Heading = ({ as: Tag = "div", children, className, id }: { as?: "div" | "h1"; children: React.ReactNode; className?: string; id?: string }) => {
  return (
    <Tag id={id} className={cn("text-[40px] leading-[1.25] tracking-[-1.2px] font-normal text-foreground",  className)}>
      {children}
    </Tag>
  )
}

export const SubHeading = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={cn("text-[30px] leading-[1.25] tracking-[-0.7px] font-normal text-[#919395]",  className)}>
      {children}
    </div>
  )
}

export const Label = ({ as: Tag = "div", children, className, id }: { as?: "div" | "h2"; children: React.ReactNode; className?: string; id?: string }) => {
  return (
    <Tag id={id} className={cn("text-[24px] leading-[1.25] tracking-[-0.5px] font-normal text-foreground",  className)}>
      {children}
    </Tag>
  )
}

export const Para = ({ children, className, tone = "muted" }: {
  children: React.ReactNode;
  className?: string;
  tone?: "muted" | "foreground";
}) => {
  return (
    <div className={cn(
      "text-[17px] leading-[1.25] tracking-normal font-normal",
      tone === "muted" ? "text-muted" : "text-foreground",
      className
    )}>
      {children}
    </div>
  )
}
