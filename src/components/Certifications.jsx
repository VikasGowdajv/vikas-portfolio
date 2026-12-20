import { Award } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/60"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Certifications"
          title="Credentials"
          subtitle="Verified foundational certification in networking concepts."
        />

        <div className="space-y-4">
          {CERTIFICATIONS_DATA.map((cert) => (
            <div
              key={cert.title}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900/70 dark:border-slate-800 hover:border-purple-500/40 transition-colors flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/15 dark:to-purple-500/15 border border-blue-500/20 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 shrink-0">
                <Award className="w-8 h-8" />
              </div>
              <div className="flex-grow">
                <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                  {cert.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
