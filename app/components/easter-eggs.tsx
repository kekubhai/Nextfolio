"use client";

import { useEffect } from "react";

/** Little touches: a console hello and a tab title that misses you. */
export function EasterEggs() {
  useEffect(() => {
    const w = window as unknown as { __kekuHello?: boolean };
    if (!w.__kekuHello) {
      w.__kekuHello = true;
      console.log(
        "%c hey, fellow dev 👋 %c\nYou found the console. The site is open source: https://github.com/kekubhai/Nextfolio\nSay hi → anirbanghosh060@gmail.com",
        "background:#FF4A1C;color:#17130F;font:700 14px system-ui;padding:6px 10px;border-radius:99px",
        "color:inherit;font:12px ui-monospace,monospace"
      );
    }

    let original = document.title;
    const onVis = () => {
      if (document.hidden) {
        original = document.title;
        document.title = "come back, the blocks miss you ⚽";
      } else {
        document.title = original;
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return null;
}
