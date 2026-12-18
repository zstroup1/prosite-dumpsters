"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { junkRemovalSmsHref } from "@/lib/junk-removal";
import { smsHref } from "@/lib/site";
import { ButtonLink } from "./button-link";

/** Keep shared contact controls aligned with the service being viewed. */
export function ServiceSmsLink({ children, className, appearance = "button" }: {
  children: ReactNode;
  className?: string;
  appearance?: "button" | "link";
}) {
  const pathname = usePathname();
  const href = pathname.startsWith("/junk-removal") ? junkRemovalSmsHref() : smsHref();
  return appearance === "link" ? (
    <a href={href} className={className}>{children}</a>
  ) : (
    <ButtonLink href={href} className={className}>{children}</ButtonLink>
  );
}
