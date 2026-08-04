"use client";

import Image from "next/image";
import Link from "next/link";

export interface ProjectCardProps {
  slug: string;
  category: string;
  title: string;
  summary: string;
  preview: string;
  pdf?: string;
}

const categoryLabels: Record<string, string> = {
  engineering: "Engineering",
  webdev: "Web Dev",
  class: "Class",
};

export default function ProjectCard({
  slug,
  category,
  title,
  summary,
  preview,
}: ProjectCardProps) {

  // Engineering: clean, technical feel
  if (category === "engineering") {
    return (
      <Link href={`/projects/${category}/${slug}`} className="group block">
        <div className="h-full flex flex-col overflow-hidden rounded-lg bg-gradient-to-b from-neutral-900 to-neutral-800 border border-white/10 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-400">
          {/* Technical grid pattern header */}
          <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-neutral-800 to-neutral-900">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: `linear-gradient(rgba(148,163,184,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.25) 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }} />
            <Image
              src={preview}
              alt={title}
              fill
              className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="p-5 flex-grow">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-wider">
              {categoryLabels[category]}
            </span>
            <h3 className="mt-2 text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
              {title}
            </h3>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">{summary}</p>
          </div>
          <div className="px-5 pb-4">
            <span className="text-sm text-blue-400 group-hover:text-blue-300 font-medium">
              View Details →
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Web Dev: clean modern dark cards
  if (category === "webdev") {
    return (
      <Link href={`/projects/${category}/${slug}`} className="group block">
        <div className="h-full flex flex-col overflow-hidden rounded-2xl bg-neutral-900 border border-white/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-emerald-400">
          {/* Clean modern image area */}
          <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-emerald-950 to-teal-950">
            <Image
              src={preview}
              alt={title}
              fill
              className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="p-5 flex-grow">
            <span className="inline-block px-2.5 py-0.5 text-xs font-semibold text-emerald-300 bg-emerald-500/20 rounded-full">
              {categoryLabels[category]}
            </span>
            <h3 className="mt-3 text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
              {title}
            </h3>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">{summary}</p>
          </div>
          <div className="px-5 pb-5">
            <span className="text-sm text-emerald-400 group-hover:text-emerald-300 font-semibold">
              Learn More →
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Class projects - academic feel with purple theme
  return (
    <Link href={`/projects/${category}/${slug}`} className="group block">
      <div className="h-full flex flex-col overflow-hidden rounded-lg bg-gradient-to-b from-neutral-900 to-purple-950/40 border-2 border-purple-500/20 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-purple-400">
        {/* Paper-like header */}
        <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-purple-950/60 to-indigo-950/60">
          <Image
            src={preview}
            alt={title}
            fill
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-5 flex-grow">
          <span className="text-xs font-medium text-purple-300 uppercase tracking-wide">
            {categoryLabels[category]}
          </span>
          <h3 className="mt-2 text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-sm text-white/60 leading-relaxed">{summary}</p>
        </div>
        <div className="px-5 pb-4">
          <span className="text-sm text-purple-300 group-hover:text-purple-200 font-medium">
            Read More →
          </span>
        </div>
      </div>
    </Link>
  );
}
