"use client";

import Image from "next/image";
import { useState } from "react";

export function SourcePreviewImage({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <span className="relative mb-2.5 block aspect-[1.91] overflow-hidden border border-border bg-black/[0.025]">
      <Image src={src} alt="" fill unoptimized loading="eager" referrerPolicy="no-referrer" className="object-cover" onError={() => setFailed(true)} />
    </span>
  );
}
