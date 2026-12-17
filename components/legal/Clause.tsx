import type { ReactNode } from "react";

/** A numbered sub-clause, e.g. <Clause n="7.2" title="Opt-Out.">...</Clause> */
export default function Clause({
  n,
  title,
  children,
}: {
  n: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <p>
      <strong>
        {n}
        {title ? ` ${title}` : ""}
      </strong>{" "}
      {children}
    </p>
  );
}
