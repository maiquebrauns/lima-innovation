"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LIMA_CONFIG, ProjectItem } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { container } from "@/lib/ui";

interface FeaturedProjectsProps {
  projects?: ProjectItem[];
  title?: string;
  intro?: string;
}

export function FeaturedProjects({
  projects = LIMA_CONFIG.projects,
  title = "Featured projects",
  intro = "A closer look at how a few jobs came together, from scope to finished detail.",
}: FeaturedProjectsProps) {
  const listRef = useRef<HTMLUListElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const card = list.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : list.clientWidth * 0.8;
    list.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const controls =
    projects.length > 2 ? (
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous projects"
          className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-line bg-paper text-forest transition-colors hover:border-forest"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Next projects"
          className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-line bg-paper text-forest transition-colors hover:border-forest"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    ) : null;

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-snow py-20 sm:py-28">
      <div className={container}>
        <SectionHeader
          id="projects-title"
          title={title}
          intro={intro}
          measure={`${projects.length} ${projects.length === 1 ? "project" : "projects"}`}
          aside={controls}
        />
        <ul
          ref={listRef}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8"
        >
          {projects.map((p) => (
            <li key={p.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
              <Link href={`/projects/${p.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden bg-line">
                  <Image
                    src={p.image}
                    alt={p.altText}
                    fill
                    sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 31vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 text-sm font-semibold text-cedar">
                  {p.categoryLabel}, {p.location}
                </p>
                <h3 className="font-display mt-1 text-[26px] text-forest underline-offset-4 group-hover:underline">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[16px] text-granite">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
