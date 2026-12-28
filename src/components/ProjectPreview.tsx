import type { ProjectPreviewKey } from '../data/projects';

interface ProjectPreviewProps {
  previewKey: ProjectPreviewKey;
  title: string;
  previewImage?: string;
}

/**
 * Clean 16:9 OpenGraph-style miniature UI compositions for live web projects.
 * If `previewImage` is supplied on a project in src/data/projects.ts,
 * it renders that image instead.
 */
export function ProjectPreview({ previewKey, title, previewImage }: ProjectPreviewProps) {
  if (previewImage) {
    return (
      <div className="aspect-video w-full overflow-hidden bg-slate-50 border-b border-slate-200">
        <img
          src={previewImage}
          alt={`${title} live preview`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="aspect-video w-full overflow-hidden bg-slate-50 border-b border-slate-200 p-4 sm:p-5 flex items-center justify-center select-none"
    >
      {previewKey === 'easyresume' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3.5 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-[11px] font-bold tracking-tight text-slate-900">
              EasyResume AI
            </span>
            <span className="text-[10px] font-mono font-medium text-blue-600 tabular-nums">
              ATS 96 / 100
            </span>
          </div>
          <div className="grid grid-cols-12 gap-2.5 my-auto py-1">
            <div className="col-span-5 space-y-1.5">
              <div className="h-2 w-20 bg-slate-900 rounded-xs" />
              <div className="h-1.5 w-full bg-slate-200 rounded-xs" />
              <div className="h-1.5 w-4/5 bg-slate-200 rounded-xs" />
              <div className="pt-1.5 grid grid-cols-2 gap-1">
                <div className="h-5 rounded bg-blue-50 border border-blue-100 flex items-center justify-center text-[8px] font-semibold text-blue-700">
                  Builder
                </div>
                <div className="h-5 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-[8px] font-medium text-slate-600">
                  Tailor
                </div>
              </div>
            </div>
            <div className="col-span-7 rounded border border-slate-200 bg-slate-50/70 p-2 space-y-1.5">
              <div className="h-1.5 w-14 bg-blue-600 rounded-xs" />
              <div className="h-1.5 w-full bg-slate-200 rounded-xs" />
              <div className="h-1.5 w-11/12 bg-slate-200 rounded-xs" />
              <div className="h-1.5 w-3/4 bg-slate-200 rounded-xs" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-500">
            <span>4 Career Modules</span>
            <span className="font-mono tabular-nums">&lt;30s Tailor</span>
          </div>
        </div>
      )}

      {previewKey === 'birthday' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3.5 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-[11px] font-bold text-slate-900">Whose Birthday Is Today?</span>
            <span className="text-[9px] font-mono text-slate-500">Wikidata · TMDB</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto py-1">
            {[
              { initials: 'AR', label: 'Composer', year: '1967' },
              { initials: 'MS', label: 'Director', year: '1942' },
              { initials: 'KC', label: 'Scientist', year: '1962' },
            ].map((person) => (
              <div
                key={person.initials}
                className="rounded-md border border-slate-200 bg-slate-50/60 p-2 flex flex-col items-center text-center"
              >
                <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold flex items-center justify-center">
                  {person.initials}
                </div>
                <div className="mt-1.5 text-[9px] font-semibold text-slate-800">
                  {person.label}
                </div>
                <div className="text-[8px] font-mono text-slate-500 tabular-nums">
                  b. {person.year}
                </div>
              </div>
            ))}
          </div>
          <div className="text-[9px] text-slate-500 flex justify-between">
            <span>Daily Notable Figures</span>
            <span>Zero-Build Web App</span>
          </div>
        </div>
      )}

      {previewKey === 'graha-sthithi' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3.5 flex items-center gap-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          {/* South Indian Rasi Chart miniature */}
          <div className="w-24 h-24 shrink-0 grid grid-cols-4 grid-rows-4 border border-slate-300 bg-slate-50/60 text-[7px] font-mono text-slate-600">
            <div className="border-r border-b border-slate-200 flex items-center justify-center">Me</div>
            <div className="border-r border-b border-slate-200 flex items-center justify-center text-blue-700 font-semibold">Su</div>
            <div className="border-r border-b border-slate-200 flex items-center justify-center">Ve</div>
            <div className="border-b border-slate-200 flex items-center justify-center">Ju</div>
            <div className="border-r border-b border-slate-200 flex items-center justify-center">Sa</div>
            <div className="col-span-2 row-span-2 border-r border-b border-slate-200 bg-white flex flex-col items-center justify-center text-center px-1">
              <span className="text-[8px] font-sans font-bold text-slate-900">Rasi</span>
              <span className="text-[7px] text-slate-400">Kerala</span>
            </div>
            <div className="border-b border-slate-200 flex items-center justify-center">Ma</div>
            <div className="border-r border-b border-slate-200 flex items-center justify-center">Ra</div>
            <div className="border-b border-slate-200 flex items-center justify-center">Mo</div>
            <div className="border-r border-slate-200 flex items-center justify-center" />
            <div className="border-r border-slate-200 flex items-center justify-center" />
            <div className="border-r border-slate-200 flex items-center justify-center">Ke</div>
            <div className="flex items-center justify-center" />
          </div>
          <div className="flex-1 min-w-0 space-y-2">
            <div className="text-[11px] font-bold text-slate-900 leading-tight">
              Graha Sthithi
            </div>
            <div className="space-y-1 text-[9px] font-mono text-slate-600 tabular-nums">
              <div className="flex justify-between border-b border-slate-100 pb-0.5">
                <span>Nakshatra</span>
                <span className="text-slate-900">Rohini</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-0.5">
                <span>Transit</span>
                <span className="text-blue-600">Live Track</span>
              </div>
              <div className="flex justify-between">
                <span>Combustion</span>
                <span className="text-slate-900">Export CSV</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {previewKey === 'bookmarks' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex gap-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="w-24 border-r border-slate-100 pr-2.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="text-[10px] font-bold text-slate-900">Folders</div>
              <div className="px-1.5 py-1 rounded bg-blue-50 text-[9px] font-semibold text-blue-700">
                Design Refs
              </div>
              <div className="px-1.5 py-0.5 text-[9px] text-slate-600">AI Tools</div>
              <div className="px-1.5 py-0.5 text-[9px] text-slate-600">Reading</div>
            </div>
            <div className="text-[8px] font-mono text-slate-400">JSON Sync</div>
          </div>
          <div className="flex-1 space-y-1.5 my-auto">
            <div className="h-5 rounded border border-slate-200 bg-slate-50 px-2 flex items-center text-[9px] text-slate-400">
              Search bookmarks or tags...
            </div>
            {[
              { name: 'Swiss Grid Systems', host: 'typographica.org' },
              { name: 'Tailwind CSS Docs', host: 'tailwindcss.com' },
              { name: 'Figma Design Kits', host: 'figma.com' },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between px-2 py-1 rounded border border-slate-100 bg-slate-50/50"
              >
                <span className="text-[9px] font-semibold text-slate-800 truncate">
                  {item.name}
                </span>
                <span className="text-[8px] font-mono text-slate-400 shrink-0 ml-2">
                  {item.host}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {previewKey === 'streakflow' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3.5 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-900">StreakFlow</span>
            <span className="text-[10px] font-mono font-semibold text-blue-600 tabular-nums">
              21-Day Streak
            </span>
          </div>
          <div className="grid grid-cols-10 gap-1.5 my-auto py-1">
            {Array.from({ length: 30 }).map((_, idx) => {
              const intensity =
                idx % 7 === 0
                  ? 'bg-slate-100'
                  : idx > 22
                  ? 'bg-blue-600'
                  : idx % 3 === 0
                  ? 'bg-blue-400'
                  : 'bg-blue-200';
              return <div key={idx} className={`aspect-square rounded-xs ${intensity}`} />;
            })}
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-500">
            <span>Daily Consistency Grid</span>
            <span className="font-mono tabular-nums">92% Month</span>
          </div>
        </div>
      )}

      {previewKey === 'sol-luna' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3.5 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-tight text-slate-900">Sol Luna</span>
            <span className="text-[9px] font-mono text-slate-500 tabular-nums">12h 14m Daylight</span>
          </div>
          <div className="relative h-16 flex items-center justify-center">
            <svg viewBox="0 0 220 68" className="w-full h-full">
              <line x1="12" y1="54" x2="208" y2="54" stroke="#E2E8F0" strokeWidth="1.5" />
              <path
                d="M 24 54 Q 110 -8 196 54"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
              <circle cx="110" cy="23" r="9" fill="#2563EB" />
              <circle cx="176" cy="40" r="6" fill="#0F172A" />
              <circle cx="178.5" cy="39" r="5" fill="#FFFFFF" />
            </svg>
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 tabular-nums">
            <span>Rise 06:18</span>
            <span>Noon 12:25</span>
            <span>Set 18:32</span>
          </div>
        </div>
      )}

      {previewKey === 'chronos' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3.5 flex flex-col items-center justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="w-full flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-900">Chronos</span>
            <span className="text-[9px] text-slate-500">Launch Countdown</span>
          </div>
          <div className="grid grid-cols-4 gap-2 w-full max-w-[210px] my-auto">
            {[
              { value: '14', label: 'Days' },
              { value: '08', label: 'Hrs' },
              { value: '42', label: 'Min' },
              { value: '19', label: 'Sec' },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded border border-slate-200 bg-slate-50 py-1.5 text-center"
              >
                <div className="text-sm font-mono font-bold text-slate-900 tabular-nums">
                  {unit.value}
                </div>
                <div className="text-[8px] text-slate-500">{unit.label}</div>
              </div>
            ))}
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full w-2/3 bg-blue-600 rounded-full" />
          </div>
        </div>
      )}
    </div>
  );
}
