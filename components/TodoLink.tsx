"use client";

import type { ComponentProps } from "react";

/** A link whose page is not designed yet. Swap for next/link once the route exists. */
export function TodoLink(props: ComponentProps<"a">) {
  return <a href="#" {...props} onClick={(e) => e.preventDefault()} />;
}
