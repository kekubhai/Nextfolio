import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404",
  description: "Error 404",
};

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80vh] flex-col justify-center pt-32">
      <p className="eyebrow mb-4">Error 404</p>
      <h1 className="display text-[30vw] leading-[0.8] text-tomato md:text-[18rem]">
        4<span className="serif font-normal text-ink">0</span>4
      </h1>
      <p className="mt-6 max-w-md text-lg text-ink-soft">
        Oops! The page you&rsquo;re looking for doesn&rsquo;t seem to exist. Maybe a bug ate it.
      </p>
      <a href="/" className="sticker mt-8 w-fit bg-lime">← Back to the playground</a>
    </section>
  );
}
