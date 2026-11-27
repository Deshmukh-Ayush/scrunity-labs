import type { ReactNode } from "react";
import * as Annotation from "@/components/annotation/annotation";
import { SourcePreviewImage } from "./source-preview-image";

export function InlineAnnotation({
  children,
  label,
  note,
  href,
  image,
}: {
  children: ReactNode;
  label: string;
  note?: string;
  href?: string;
  image?: string;
}) {
  return (
    <Annotation.Note>
      <Annotation.Trigger buttonLabel={href ? `Preview source: ${label}` : `Show note: ${label}`}>
        {href ? <a href={href} className="underline decoration-accent/35 underline-offset-3">{children}</a> : children}
      </Annotation.Trigger>
      <Annotation.Card className="w-[min(320px,calc(100vw-24px))] gap-3">
        <Annotation.Header>
          <Annotation.Label>{href ? new URL(href).hostname.replace(/^www\./, "") : label}</Annotation.Label>
        </Annotation.Header>
        {href && (
          <a href={href} className="group block text-[14px] leading-snug text-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {image && <SourcePreviewImage src={image} />}
            {label} <span aria-hidden className="text-muted group-hover:text-accent">↗</span>
          </a>
        )}
        {note && <p className="text-[14px] leading-[1.65] text-foreground/70">{note}</p>}
      </Annotation.Card>
    </Annotation.Note>
  );
}
