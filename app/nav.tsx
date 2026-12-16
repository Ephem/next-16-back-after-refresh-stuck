"use client";

import { usePathname, useRouter } from "next/navigation";

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav>
      <p>
        usePathname(): <code>{pathname}</code>
      </p>
      <button onClick={() => window.history.pushState(null, "", "/a")}>
        pushState /a
      </button>{" "}
      <button onClick={() => router.refresh()}>router.refresh()</button>
    </nav>
  );
}
