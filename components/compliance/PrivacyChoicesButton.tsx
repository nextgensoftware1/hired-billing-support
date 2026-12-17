"use client";

import type { ReactNode } from "react";
import { openPrivacyChoices } from "@/lib/cookie-consent";

/** Renders as a text link that opens the cookie/privacy preferences panel. */
export default function PrivacyChoicesButton({
  children = "Your Privacy Choices",
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={openPrivacyChoices}
      className={className}
      style={
        className
          ? undefined
          : {
              background: "none",
              border: 0,
              padding: 0,
              color: "inherit",
              textDecoration: "underline",
              cursor: "pointer",
              font: "inherit",
            }
      }
    >
      {children}
    </button>
  );
}
