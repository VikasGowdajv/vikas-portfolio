import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/60 bg-white/50 dark:bg-slate-950/30"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Education"
          title="Academic Background"
          subtitle="My formal education in computer applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_DATA.map((edu) => (
            <div
              key={edu.degree}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900/70 dark:border-slate-800 hover:border-blue-500/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-500/10 text-purple-700 border border-purple-500/20 dark:text-purple-300">
                    {edu.period}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  {edu.institution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
