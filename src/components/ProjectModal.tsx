import { useEffect, useRef } from 'react';
import { CheckCircle2, MessageCircle, PencilLine, X } from 'lucide-react';
import { type ProjectItem, buildWhatsAppUrl } from '../data/companyData';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Light-dismiss fallback for browsers without closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const whatsappUrl = project
    ? buildWhatsAppUrl(
        `Hello Hamza Nawaz, I saw the "${project.title}" project (${project.clientName}) on KN Technologies and would like to discuss a similar solution.`
      )
    : '#';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      closedby="any"
      onClose={onClose}
      className="m-auto w-[min(46rem,calc(100vw-2rem))] max-h-[90dvh] rounded-2xl bg-white text-[#071A36] p-0 shadow-2xl border border-slate-200 overflow-hidden"
    >
      {project && (
        <div className="flex flex-col max-h-[90dvh]">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 px-6 py-5 bg-[#071A36] text-white border-b border-white/10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#8EC5FF]">
                Project {project.number} &bull; {project.industry}
              </span>
              <h1 id="project-modal-title" className="text-xl sm:text-2xl font-bold mt-1">
                {project.title}
              </h1>
              <p className="text-sm text-slate-300 mt-0.5">Client: {project.clientName}</p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              autoFocus
              aria-label="Close project details"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="p-6 overflow-y-auto space-y-6">
            <ProjectMockup type={project.mockupType} title={project.title} />

            {project.isEditableDetails && project.editableNote && (
              <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-900">
                <PencilLine className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
                <span>{project.editableNote}</span>
              </div>
            )}

            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#1455C0] mb-2">
                Project Overview
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {project.fullDescription}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#1455C0] mb-3">
                Implemented Capabilities &amp; Modules
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-lg bg-[#F5F7FB] border border-slate-200/80 px-3.5 py-2.5 text-sm text-[#071A36] font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#168BFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#1455C0] mb-2.5">
                Project Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-[#071A36]/5 border border-[#071A36]/15 text-xs font-semibold text-[#071A36]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="px-6 py-4 bg-[#F5F7FB] border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-slate-600">
              Need a similar custom system for your business?
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#168BFF] hover:bg-[#1455C0] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Discuss With Hamza Nawaz</span>
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
