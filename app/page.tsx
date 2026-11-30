import React from "react";
import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { FilmHome } from "@/components/experience/FilmHome";
import { buildMetadata } from "@/lib/seo";
import "./film.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = buildMetadata({
  title: "AVERXON Studios and IT Solutions",
  description:
    "AVERXON makes Filipino games from folklore and tackles IT projects from first conversation to working system. Based in Marinduque, Philippines.",
  canonicalPath: "/",
  ogImage: "/assets/games/chronicles-of-babaylan/posters/bakunawa-key-art.png",
  noIndex: false,
});

export default function HomePage() {
  return (
    <div className={archivo.variable}>
      <FilmHome />
    </div>
  );
}
