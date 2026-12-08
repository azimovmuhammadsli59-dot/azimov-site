import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { AmbientParticles } from './components/AmbientParticles';
import { ContactSection } from './components/ContactSection';
import { HeroScene3D } from './components/HeroScene3D';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { SkillIcon } from './components/SkillIcon';
import {
  DEVELOPER_INFO,
  NAV_LINKS,
  PROJECT_FILTERS,
  PROJECTS,
  SKILLS,
  type ProjectCategory,
} from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero entrance animation (compositor-only transform & opacity)
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Skills stagger animation
      gsap.from('.skill-card', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#konikmalar-grid',
          start: 'top 88%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#050505] text-white selection:bg-white selection:text-[#050505]"
    >
      <AmbientParticles />
      <Navbar />

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section
          id="bosh-sahifa"
          className="relative min-h-screen flex flex-col justify-center pt-20 pb-12 sm:pt-24 sm:pb-16 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto w-full px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Typographic Anchor */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <p className="hero-stagger font-mono-num text-xs sm:text-sm tracking-[0.22em] text-[#A0A0A0]">
                  {DEVELOPER_INFO.title}
                </p>

                <h1 className="hero-stagger font-display text-[clamp(2.35rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-white text-balance">
                  {DEVELOPER_INFO.name}
                </h1>

                <p className="hero-stagger text-base sm:text-lg text-[#A0A0A0] leading-relaxed max-w-xl">
                  {DEVELOPER_INFO.heroDescription}
                </p>

                <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('loyihalar')}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-white text-[#050505] rounded-lg hover:bg-[#e5e5e5] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                  >
                    <span>Loyihalarimni ko‘rish</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('boglanish')}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium bg-[#111111] text-white border border-[#292929] hover:border-white rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Men bilan bog‘lanish</span>
                  </button>
                </div>
              </div>

              {/* Right Interactive 3D Metallic Sculpture */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="w-full max-w-[560px] aspect-square">
                  <HeroScene3D />
                </div>
              </div>
            </div>

            {/* Subtle scroll cue */}
            <div className="mt-8 lg:mt-6 flex items-center justify-between border-t border-[#1d1d1d] pt-6 text-xs text-[#A0A0A0]">
              <button
                type="button"
                onClick={() => scrollToSection('men-haqimda')}
                className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
              >
                <span>Pastga aylantiring</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="font-mono-num hidden sm:inline text-[#737373]">
                {DEVELOPER_INFO.brand}
              </span>
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section id="men-haqimda" className="relative z-10 py-24 sm:py-32 border-t border-[#292929]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5 gsap-reveal">
                <p className="text-xs font-mono-num uppercase tracking-[0.2em] text-[#A0A0A0] mb-4">
                  01 · Profil
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
                  {DEVELOPER_INFO.aboutTitle}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-5 gsap-reveal">
                <p className="text-lg sm:text-xl text-white leading-relaxed font-normal">
                  {DEVELOPER_INFO.aboutLead}
                </p>
                <p className="text-base text-[#A0A0A0] leading-relaxed">
                  {DEVELOPER_INFO.aboutSecondary}
                </p>
              </div>
            </div>

            {/* Full-width Statistics Row */}
            <div className="gsap-reveal grid grid-cols-1 sm:grid-cols-3 border border-[#292929] rounded-xl bg-[#111111] divide-y sm:divide-y-0 sm:divide-x divide-[#292929]">
              {DEVELOPER_INFO.stats.map((stat) => (
                <div key={stat.label} className="p-7 sm:p-8 flex flex-col justify-between gap-2">
                  <span className="font-mono-num text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </span>
                  <span className="text-sm text-[#A0A0A0]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="konikmalar" className="relative z-10 py-24 sm:py-32 border-t border-[#292929]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 gsap-reveal">
              <div>
                <p className="text-xs font-mono-num uppercase tracking-[0.2em] text-[#A0A0A0] mb-4">
                  02 · Texnologiyalar
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
                  Mening ko‘nikmalarim
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#A0A0A0] max-w-md">
                Frontend va backend yo‘nalishlarida zamonaviy, tezkor va ishonchli veb-yechimlar
                yaratish uchun foydalaniladigan asosiy texnologiyalar.
              </p>
            </div>

            <div
              id="konikmalar-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {SKILLS.map((skill, idx) => (
                <article
                  key={skill.id}
                  className="skill-card group bg-[#111111] border border-[#292929] hover:border-white/50 rounded-xl p-7 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#050505] border border-[#292929] group-hover:border-white/40 flex items-center justify-center text-white transition-colors duration-200">
                      <SkillIcon id={skill.id} />
                    </div>
                    <span className="font-mono-num text-xs text-[#666666] group-hover:text-[#A0A0A0] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A0A0A0] mb-1.5">
                      <span>{skill.category}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-2">
                      {skill.name}
                    </h3>
                    <p className="text-sm text-[#A0A0A0] leading-relaxed">{skill.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="loyihalar" className="relative z-10 py-24 sm:py-32 border-t border-[#292929]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 gsap-reveal">
              <div>
                <p className="text-xs font-mono-num uppercase tracking-[0.2em] text-[#A0A0A0] mb-4">
                  03 · Tanlangan ishlar
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
                  Mening loyihalarim
                </h2>
              </div>

              {/* Interactive Category Filter Segmented Control */}
              <div
                className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#111111] border border-[#292929] rounded-lg self-start lg:self-auto"
                role="group"
                aria-label="Loyihalarni turkumlar bo‘yicha saralash"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setActiveFilter(filter.key)}
                      aria-pressed={isActive}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isActive
                          ? 'bg-white text-[#050505]'
                          : 'text-[#A0A0A0] hover:text-white hover:bg-[#1a1a1a]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredProjects.map((project) => (
                <ProjectCard key={`${project.number}-${project.url}`} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-[#292929] bg-[#050505]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#1d1d1d]">
            <div className="space-y-2">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {DEVELOPER_INFO.name}
              </p>
              <p className="font-mono-num text-xs tracking-[0.2em] text-[#A0A0A0]">
                {DEVELOPER_INFO.title}
              </p>
              <p className="text-sm sm:text-base text-[#e5e5e5] pt-2">
                “{DEVELOPER_INFO.footerQuote}”
              </p>
            </div>

            <nav aria-label="Quyi sahifa navigatsiyasi" className="flex flex-wrap gap-x-6 gap-y-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="text-sm text-[#A0A0A0] hover:text-white transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A0A0A0]">
            <p>{DEVELOPER_INFO.copyright}</p>
            <span className="font-mono-num text-[#666666]">{DEVELOPER_INFO.brand}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
