"use client";

import { type ReactNode, useEffect, useState } from "react";

/* The header takes the material of the section beneath it: ice, or fire while
   a section marked data-world="fire" is at the top of the window. */
export function HeaderWorld({ children }: { children: ReactNode }) {
  const [fire, setFire] = useState(false);

  useEffect(() => {
    const under = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) under.add(entry.target);
          else under.delete(entry.target);
        }
        setFire(under.size > 0);
      },
      { rootMargin: "0px 0px -95% 0px" },
    );
    document.querySelectorAll('[data-world="fire"]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <header className={fire ? "site-header fire" : "site-header"}>{children}</header>;
}
