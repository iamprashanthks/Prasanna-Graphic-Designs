import {
  Camera,
  CheckSquare,
  Globe,
  Heart,
  Mail,
  MessageSquare,
  Share2,
  Video,
} from 'lucide-react';
import type { TemplatePreviewKey } from '../data/templates';

interface TemplatePreviewProps {
  previewKey: TemplatePreviewKey;
}

/**
 * Clean 4:3 miniature visual mockups for each digital template product.
 * Uses structured tables, grid sheets, and document previews instead of generic stock boxes.
 */
export function TemplatePreview({ previewKey }: TemplatePreviewProps) {
  return (
    <div
      aria-hidden="true"
      className="aspect-[4/3] w-full overflow-hidden bg-slate-50 border-b border-slate-200 p-4 sm:p-5 flex items-center justify-center select-none"
    >
      {previewKey === 'finflow' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-[10px] font-bold text-slate-900">FinFlow · Cashflow OS</span>
            <span className="text-[9px] font-mono text-emerald-700 font-medium tabular-nums">
              +34% Saved
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            <div className="rounded bg-slate-50 border border-slate-200/80 p-1.5">
              <div className="text-[8px] text-slate-500">Income</div>
              <div className="text-[10px] font-mono font-bold text-slate-900 tabular-nums">
                ₹1,25,000
              </div>
            </div>
            <div className="rounded bg-slate-50 border border-slate-200/80 p-1.5">
              <div className="text-[8px] text-slate-500">Expenses</div>
              <div className="text-[10px] font-mono font-bold text-slate-900 tabular-nums">
                ₹82,400
              </div>
            </div>
            <div className="rounded bg-blue-50 border border-blue-200/80 p-1.5">
              <div className="text-[8px] text-blue-700">Savings</div>
              <div className="text-[10px] font-mono font-bold text-blue-700 tabular-nums">
                ₹42,600
              </div>
            </div>
          </div>
          <div className="space-y-1 text-[8px] font-mono text-slate-600 tabular-nums">
            <div className="grid grid-cols-3 border-b border-slate-100 pb-0.5">
              <span>Housing &amp; Bills</span>
              <span className="text-right">₹34,000</span>
              <span className="text-right text-slate-400">27%</span>
            </div>
            <div className="grid grid-cols-3 border-b border-slate-100 pb-0.5">
              <span>Groceries</span>
              <span className="text-right">₹18,500</span>
              <span className="text-right text-slate-400">15%</span>
            </div>
            <div className="grid grid-cols-3">
              <span>SIP &amp; Reserve</span>
              <span className="text-right text-blue-600 font-semibold">₹42,600</span>
              <span className="text-right text-blue-600">34%</span>
            </div>
          </div>
        </div>
      )}

      {previewKey === 'taxflow' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-[10px] font-bold text-slate-900">TaxFlow · FY Summary</span>
            <span className="text-[9px] font-mono text-blue-600 font-semibold">FY 2026–27</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 my-2">
            <div className="rounded bg-slate-50 border border-slate-200/80 p-2">
              <div className="text-[8px] text-slate-500">Gross Receipts</div>
              <div className="text-[11px] font-mono font-bold text-slate-900 tabular-nums">
                ₹14,80,000
              </div>
            </div>
            <div className="rounded bg-emerald-50 border border-emerald-200/80 p-2">
              <div className="text-[8px] text-emerald-700">Deductions Logged</div>
              <div className="text-[11px] font-mono font-bold text-emerald-700 tabular-nums">
                ₹2,45,000
              </div>
            </div>
          </div>
          <div className="space-y-1 text-[8px] font-mono text-slate-600 tabular-nums">
            <div className="grid grid-cols-3 border-b border-slate-100 pb-0.5">
              <span>TDS Credit</span>
              <span className="text-right">₹48,200</span>
              <span className="text-right text-emerald-600">Matched</span>
            </div>
            <div className="grid grid-cols-3">
              <span>Est. Regime Delta</span>
              <span className="text-right text-blue-600 font-semibold">-₹19,400</span>
              <span className="text-right text-blue-600">New</span>
            </div>
          </div>
        </div>
      )}

      {previewKey === 'payoff-os' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-[10px] font-bold text-slate-900">PayOff OS · EMI Planner</span>
            <span className="text-[9px] font-mono text-blue-600 font-semibold">Avalanche</span>
          </div>
          <div className="flex items-end gap-2 h-16 px-1 my-1">
            {[92, 78, 64, 50, 38, 25, 14, 6].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col justify-end h-full">
                <div
                  style={{ height: `${height}%` }}
                  className={`rounded-t-xs ${idx < 3 ? 'bg-slate-300' : 'bg-blue-600'}`}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[9px] font-mono tabular-nums">
            <span className="text-slate-500">Interest Saved</span>
            <span className="font-bold text-slate-900">₹2,14,800 · 14 mos faster</span>
          </div>
        </div>
      )}

      {previewKey === 'social-icons' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <span className="text-[10px] font-bold text-slate-900">500+ Vector Icons</span>
            <span className="text-[8px] font-mono text-slate-500">SVG · PNG · 24px</span>
          </div>
          <div className="grid grid-cols-4 gap-2 my-auto py-1">
            {[Share2, Heart, MessageSquare, Camera, Video, Globe, Mail, CheckSquare].map(
              (Icon, idx) => (
                <div
                  key={idx}
                  className={`aspect-square rounded-md border flex items-center justify-center ${
                    idx === 0 || idx === 5
                      ? 'bg-blue-50 border-blue-200 text-blue-600'
                      : 'bg-slate-50 border-slate-200/80 text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              )
            )}
          </div>
          <div className="flex justify-between text-[8px] font-mono text-slate-500">
            <span>Outline · Solid · Mono</span>
            <span>1.75px Stroke</span>
          </div>
        </div>
      )}

      {previewKey === 'solo-founder-ai' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex gap-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="w-24 border-r border-slate-100 pr-2 space-y-1.5 text-[8px] font-mono text-slate-500">
            <div className="font-sans font-bold text-[9px] text-slate-900 mb-1">Vault / OS</div>
            <div className="text-blue-600 font-semibold">01_strategy.md</div>
            <div>02_offers.md</div>
            <div>03_content.md</div>
            <div>04_prompts.md</div>
            <div>05_weekly.md</div>
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-bold text-slate-900">
                Solo Founder’s AI OS
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="h-1.5 w-full bg-slate-200 rounded-xs" />
                <div className="h-1.5 w-5/6 bg-slate-200 rounded-xs" />
                <div className="h-1.5 w-2/3 bg-blue-200 rounded-xs" />
              </div>
            </div>
            <div className="rounded bg-slate-50 border border-slate-200/80 p-2 text-[8px] font-mono text-slate-600">
              Obsidian · Plain .md · Local Folders
            </div>
          </div>
        </div>
      )}

      {previewKey === 'student-os' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <span className="text-[10px] font-bold text-slate-900">Student OS · Semester 04</span>
            <span className="text-[9px] font-mono text-blue-600 font-semibold tabular-nums">
              GPA 9.1
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-1.5">
            <div className="rounded border border-slate-200 bg-slate-50/70 p-2 space-y-1">
              <div className="text-[8px] font-semibold text-slate-700">Courses</div>
              <div className="text-[8px] text-slate-500">· Data Structures</div>
              <div className="text-[8px] text-slate-500">· Visual Design</div>
              <div className="text-[8px] text-slate-500">· Economics 201</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50/70 p-2 space-y-1">
              <div className="text-[8px] font-semibold text-slate-700">Upcoming</div>
              <div className="flex justify-between text-[8px]">
                <span className="text-slate-600">Lab Report</span>
                <span className="font-mono text-blue-600">Fri</span>
              </div>
              <div className="flex justify-between text-[8px]">
                <span className="text-slate-600">Midterm</span>
                <span className="font-mono text-slate-500">12d</span>
              </div>
            </div>
          </div>
          <div className="text-[8px] text-slate-500 flex justify-between">
            <span>Education Workspace Template</span>
            <span>Ready to Import</span>
          </div>
        </div>
      )}

      {previewKey === 'proposal-word' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3.5 flex gap-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="w-1/2 rounded border border-slate-200 bg-slate-50/70 p-2.5 flex flex-col justify-between">
            <div className="text-[8px] font-mono text-blue-600 font-semibold">DOCX · A4</div>
            <div>
              <div className="text-[10px] font-bold text-slate-900 leading-tight">
                Project Scope &amp; Proposal
              </div>
              <div className="mt-1 h-0.5 w-8 bg-blue-600" />
            </div>
            <div className="text-[7px] text-slate-500">Prepared for Client</div>
          </div>
          <div className="w-1/2 flex flex-col justify-between py-0.5">
            <div className="space-y-1.5">
              <div className="text-[8px] font-semibold text-slate-800">Milestone Schedule</div>
              <div className="flex justify-between text-[8px] font-mono text-slate-600 border-b border-slate-100 pb-0.5">
                <span>Discovery</span>
                <span>Wk 1</span>
              </div>
              <div className="flex justify-between text-[8px] font-mono text-slate-600 border-b border-slate-100 pb-0.5">
                <span>Design</span>
                <span>Wk 2–3</span>
              </div>
              <div className="flex justify-between text-[8px] font-mono text-slate-600">
                <span>Handover</span>
                <span>Wk 4</span>
              </div>
            </div>
            <div className="text-[8px] text-slate-400">Word &amp; Google Docs</div>
          </div>
        </div>
      )}

      {previewKey === 'weekly-focus' && (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <span className="text-[10px] font-bold text-slate-900">Weekly Focus Planner</span>
            <span className="text-[8px] font-mono text-slate-500">Week 48</span>
          </div>
          <div className="space-y-1.5 my-auto">
            {[
              { task: 'Ship brochure print proofs', done: true },
              { task: 'Finalize Q4 financial sheet', done: true },
              { task: 'Record template walkthrough', done: false },
            ].map((item) => (
              <div
                key={item.task}
                className="flex items-center gap-2 px-2 py-1 rounded bg-slate-50 border border-slate-100"
              >
                <span
                  className={`w-3 h-3 rounded-xs border flex items-center justify-center text-[8px] ${
                    item.done
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-slate-300'
                  }`}
                >
                  {item.done ? '✓' : ''}
                </span>
                <span
                  className={`text-[9px] truncate ${
                    item.done ? 'text-slate-400 line-through' : 'text-slate-800 font-medium'
                  }`}
                >
                  {item.task}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[8px] text-slate-500">
            <span>Top 3 Daily Priorities</span>
            <span className="font-mono text-blue-600 tabular-nums">67% Done</span>
          </div>
        </div>
      )}
    </div>
  );
}
