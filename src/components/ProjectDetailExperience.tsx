import React from "react";
import Image from "next/image";
import Link from "next/link";
import { LIMA_CONFIG, ProjectItem } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollVideoStage } from "@/components/ScrollVideoStage";
import { QuoteForm } from "@/components/QuoteForm";
import { button, container } from "@/lib/ui";

interface ProjectDetailProps {
  project: ProjectItem;
}

function sentenceCase(text: string): string {
  const lower = text.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function ProjectDetailExperience({ project }: ProjectDetailProps) {
  const category = project.categoryLabel.toLowerCase();
  const others = LIMA_CONFIG.projects.filter((p) => p.category === project.category && p.slug !== project.slug);
  const steps = project.roadmap ?? [];

  return (
    <div className="pt-[72px]">
      <section aria-labelledby="project-title" className="bg-snow pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className={container}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-granite">
              <li>
                <Link href="/" className="underline-offset-4 hover:text-forest hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#projects" className="underline-offset-4 hover:text-forest hover:underline">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-forest">
                {project.title}
              </li>
            </ol>
          </nav>
          <p className="mt-8 text-sm font-semibold text-cedar">
            {project.categoryLabel}, {project.location}
          </p>
          <h1 id="project-title" className="font-display mt-2 max-w-[18ch] text-[clamp(2.75rem,7vw,5rem)] text-forest">
            {project.title}
          </h1>
          <p className="mt-5 max-w-[60ch] text-pretty text-lg text-granite sm:text-xl">{project.description}</p>
        </div>
      </section>

      {project.videoUrl && steps.length > 0 ? (
        <ScrollVideoStage
          src={project.videoUrl}
          mobileSrc={project.mobileVideoUrl}
          poster={project.videoPoster}
          steps={steps}
          label={`${project.title} renovation footage`}
        />
      ) : (
        <div className={container}>
          <div className="relative aspect-[16/9] overflow-hidden bg-line">
            <Image src={project.image} alt={project.altText} fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" />
          </div>
        </div>
      )}

      <section aria-labelledby="details-title" className="bg-snow py-16 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-7">
            <h2 id="details-title" className="font-display text-[clamp(2rem,4vw,2.75rem)] text-forest">
              About the project
            </h2>
            <p className="mt-5 max-w-[62ch] text-pretty text-lg text-ink">{project.longDescription ?? project.description}</p>
            {project.scope && (
              <p className="mt-6 text-granite">
                <span className="font-semibold text-forest">Scope: </span>
                {sentenceCase(project.scope)}
              </p>
            )}
          </div>
          {project.features && project.features.length > 0 && (
            <div className="lg:col-span-5">
              <h2 className="text-sm font-semibold text-granite">What we installed</h2>
              <ul className="mt-3 border-t border-forest/40">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 border-b border-line py-4 text-[17px]">
                    <span aria-hidden="true" className="mt-[13px] h-px w-4 shrink-0 bg-cedar" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/services/${project.category}`} className={button("secondary")}>
                  More {category} work
                </Link>
                <Link href="/#projects" className={button("ghost-dark")}>
                  Back to all projects
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {steps.length > 0 && (
        <section aria-labelledby="stages-title" className="bg-paper py-16 sm:py-24">
          <div className={container}>
            <SectionHeader id="stages-title" title="How the work came together" measure={`${steps.length} stages`} />
            <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-forest/40 pt-6">
                  <span className="font-display block text-[48px] leading-none text-cedar">{i + 1}</span>
                  <h3 className="font-display mt-4 text-[24px] text-forest">{s.title}</h3>
                  <p className="mt-3 text-[16px] text-granite">{s.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {project.gallery && project.gallery.length > 0 && (
        <section aria-labelledby="photos-title" className={`${steps.length > 0 ? "bg-snow" : "bg-paper"} py-16 sm:py-24`}>
          <div className={container}>
            <SectionHeader
              id="photos-title"
              title="Project photos"
              measure={`${project.gallery.length} ${project.gallery.length === 1 ? "photo" : "photos"}`}
            />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((src, i) => (
                <li key={src} className="relative aspect-[4/3] overflow-hidden bg-line">
                  <Image
                    src={src}
                    alt={`${project.title}, photo ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
            {others.length > 0 && (
              <p className="mt-12 text-granite">
                Another {category} project:{" "}
                <Link href={`/projects/${others[0].slug}`} className="font-semibold text-forest underline decoration-cedar underline-offset-4">
                  {others[0].title}
                </Link>
              </p>
            )}
          </div>
        </section>
      )}

      <QuoteForm defaultService={project.category} title="Planning something similar?" />
    </div>
  );
}
