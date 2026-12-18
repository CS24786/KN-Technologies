import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, FolderKanban } from 'lucide-react';
import { CLIENT_PROJECTS, type ProjectItem } from '../data/companyData';
import { gsap, usePrefersReducedMotion } from '../lib/motion';
import { MagneticWrap } from './motion/MagneticButton';
import { ProjectMockup } from './ProjectMockup';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-card-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="projects" className="relative overflow-hidden py-16 sm:py-22 bg-[#071A36] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#168BFF]/10 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8EC5FF]">
            <FolderKanban className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
            <span>Real-World Client Projects</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Delivered Commercial Software Solutions
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Four completed client engagements engineered for active businesses across manufacturing, fuel stations,
            garments, and trading operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 projects-grid">
          {CLIENT_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="project-card-reveal group flex flex-col justify-between rounded-2xl bg-[#0E2952]/70 border border-white/15 p-5 sm:p-7 hover:border-[#168BFF]/60 transition-all duration-300 hover:shadow-2xl hover:shadow-[#168BFF]/10"
            >
              <div className="space-y-5">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#168BFF]">
                      Project {project.number} &bull; {project.industry}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-300 mt-0.5">
                      {project.clientName}
                    </p>
                  </div>
                </div>

                {/* Software Window Mockup */}
                <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <ProjectMockup type={project.mockupType} title={project.title} />
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Highlighted features preview */}
                <div className="grid grid-cols-2 gap-2">
                  {project.features.slice(0, 4).map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#168BFF] shrink-0" aria-hidden="true" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 group-hover:border-[#168BFF]/35 text-[11px] font-medium text-slate-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <MagneticWrap>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#168BFF] hover:bg-[#1455C0] text-white text-sm font-semibold transition-colors shrink-0 min-h-[44px] cursor-pointer"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </MagneticWrap>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
