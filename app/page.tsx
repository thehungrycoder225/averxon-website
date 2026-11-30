import React from "react";
import type { Metadata } from "next";
import { FilmHome } from "@/components/experience/FilmHome";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AVERXON Studios and IT Solutions",
  description:
    "AVERXON makes Filipino games from folklore and tackles IT projects from first conversation to working system. Based in Marinduque, Philippines.",
  canonicalPath: "/",
  ogImage: "/assets/games/chronicles-of-babaylan/posters/bakunawa-key-art.png",
  noIndex: false,
});

export default function HomePage() {
  return <FilmHome />;
}
