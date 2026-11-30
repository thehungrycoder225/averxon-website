import React from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/site/SiteHeader";
import { PageStage } from "@/components/experience/PageStage";
import { ParallaxDepthSection } from "@/components/experience/DeepParallaxStage";
import { ContactDesk } from "@/components/site/ContactDesk";

export const metadata: Metadata = buildMetadata({
  title: "Work With Us | AVERXON — Partnerships, Research & Events",
  description:
    "Reach out to AVERXON for Philippine cultural game collaborations, academic research, showcase events, and press inquiries.",
  canonicalPath: "/connect",
  ogImage: "/assets/games/chronicles-of-babaylan/posters/hero-awakening-bg.png",
  noIndex: false,
});

const COLLABORATION_PATHWAYS = [
  {
    index: "01",
    tag: "CO-DEVELOPMENT",
    title: "Game Co-Development & Publishing",
    description:
      "Partner on original Philippine folklore and traditional game titles.",
  },
  {
    index: "02",
    tag: "RESEARCH",
    title: "Cultural & Academic Research",
    description:
      "Work with universities, museums, and cultural bearers on verified storytelling and interactive archives.",
  },
  {
    index: "03",
    tag: "COMMUNITY",
    title: "Expos, Showcases & Student Mentorship",
    description:
      "Invite AVERXON to game development summits, regional innovation showcases, and campus workshops.",
  },
];

export default function ConnectPage() {
  return (
    <>
      <SiteHeader />
      <PageStage from={15} to={15} />
      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-5 py-14 md:px-8 md:py-20 xl:px-12"
      >
        <section id="launch" className="avx-film avx-desk night" aria-label="Contact us">
          <ContactDesk as="h1" />
        </section>


        <ParallaxDepthSection intensity={0.85}>
          <section
            aria-label="Collaboration pathways"
            className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0"
          >
            <div className="flex flex-col border border-[#F5F5FA]/10 bg-gradient-to-b from-[#151729]/85 via-[#090B16]/90 to-[#030237]/95 lg:col-span-12">
              {COLLABORATION_PATHWAYS.map((pathway) => (
                <div
                  key={pathway.index}
                  className="group flex-1 border-b border-[#F5F5FA]/10 p-7 transition-all duration-500 last:border-b-0 hover:bg-[#8A45CD]/15 sm:p-8"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-[2px] w-4 bg-[#8A45CD] transition-all duration-300 group-hover:w-7 group-hover:bg-[#FDB001]"
                      />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[#FF6924]">
                        {pathway.index} &bull; {pathway.tag}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-[#F5F5FA]">
                      {pathway.title}
                    </h2>
                    <p className="text-sm leading-[1.7] text-[#B6B9C9]">
                      {pathway.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </section>
        </ParallaxDepthSection>
      </main>
    </>
  );
}
