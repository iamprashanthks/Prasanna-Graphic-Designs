import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectPreview } from './ProjectPreview';

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-slate-50 border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 mb-2">Live Web Projects</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Interactive tools &amp; web applications in production.
            </h2>
          </div>
          <p className="text-sm text-slate-600 md:text-right shrink-0 tabular-nums">
            {projects.length} live deployments
          </p>
        </div>

        {/* 3-column responsive project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-md transition-all duration-200"
            >
              <ProjectPreview
                previewKey={project.previewKey}
                title={project.title}
                previewImage={project.previewImage}
              />

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                {/* Quiet unboxed metadata line */}
                <p className="text-xs font-medium text-slate-500">
                  <span>{project.type}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{project.stack}</span>
                </p>

                <h3 className="mt-2 text-lg font-semibold text-slate-900 leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 text-sm font-semibold text-slate-900 bg-slate-50 hover:bg-zinc-900 hover:text-white border border-slate-200 hover:border-zinc-900 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Visit Live Site
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
