"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="wrap flex min-h-[70vh] flex-col justify-center pt-32">
      <h1 className="display text-6xl md:text-8xl">Build failed 💥</h1>
      <p className="mt-4 text-lg text-ink-soft">Oops! Something went wrong... maybe try refreshing?</p>
      <button type="button" onClick={reset} className="sticker mt-8 w-fit bg-lime">↻ Try again</button>
    </section>
  );
}
