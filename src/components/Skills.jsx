import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Technical Skills"
          title="Tools & Technologies"
          subtitle="An honest overview of the operating systems, cloud services, networking concepts, and tools I work with and study."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.title}
                className={`p-6 rounded-2xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900/70 dark:border-slate-800 ${category.border} transition-all duration-200 hover:-translate-y-0.5`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 dark:bg-slate-950/80 dark:border-slate-800">
                    <IconComponent className={`w-5 h-5 ${category.accent}`} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-medium rounded-lg bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-950/80 dark:text-slate-300 dark:border-slate-800/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
