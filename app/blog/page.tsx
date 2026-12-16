import type { Metadata } from "next";
import MediumBlogCards from "app/components/MediumBlogCards";

export const metadata: Metadata = {
  title: "Writing",
  description: "Articles and guides by Anirban on Go, TypeScript, Solana, DSA and AWS.",
};

export default function Page() {
  return <MediumBlogCards />;
}
