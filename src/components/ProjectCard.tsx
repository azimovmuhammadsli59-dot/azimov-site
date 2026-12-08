import { useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 1024) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 8;
    const rotateX = (0.5 - y) * 8;
    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: tilt.active
          ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="project-card group relative flex flex-col bg-[#111111] border border-[#292929] hover:border-[#595959] rounded-xl overflow-hidden will-change-transform"
    >
      {/* Subtle monochrome specular sheen on hover */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.06), transparent 60%)`,
        }}
        aria-hidden="true"
      />

      <ProjectArtwork visualKey={project.visualKey} title={project.name} />

      <div className="relative z-10 flex flex-col flex-1 p-6">
        <div className="flex items-center gap-2 text-xs text-[#A0A0A0] mb-3">
          <span className="font-mono-num text-white/80">{project.number}</span>
          <span aria-hidden="true">·</span>
          <span>{project.categoryLabel}</span>
        </div>

        <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-2">
          {project.name}
        </h3>

        <p className="text-sm text-[#A0A0A0] leading-relaxed mb-6 flex-1">
          {project.description}
        </p>

        <div className="pt-4 border-t border-[#222222]">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium text-white bg-[#171717] hover:bg-white hover:text-[#050505] border border-[#292929] hover:border-white rounded-lg transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Saytni ko‘rish</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
