import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/60 bg-white/50 dark:bg-slate-950/30"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Experience"
          title="Internship Timeline"
          subtitle="Hands-on industry exposure applying security practices, debugging, and collaborative development."
        />

        <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-300 dark:border-slate-800 space-y-8">
          {EXPERIENCE_DATA.map((exp) => (
            <div key={exp.company} className="relative">
              <div className="absolute -left-[37px] sm:-left-[45px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#f4f6f8] dark:bg-[#0a0f1c] border-2 border-blue-500">
                <div className="w-2 h-2 rounded-full bg-purple-500 dark:bg-purple-400" />
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900/70 dark:border-slate-800 hover:border-blue-500/40 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <span className="inline-flex self-start sm:self-auto px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-700 border border-blue-500/20 dark:text-blue-300 whitespace-nowrap">
                    {exp.duration}
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
