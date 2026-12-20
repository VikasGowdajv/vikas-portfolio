import { useState } from 'react';
import { ChevronRight, Download, Github, Linkedin, Terminal } from 'lucide-react';
import { PERSONAL_INFO, TERMINAL_TABS } from '../data/portfolioData';
import { downloadResume } from '../utils/resume';

export default function Hero({ onNavigate }) {
  const [activeTab, setActiveTab] = useState(TERMINAL_TABS[0].id);
  const currentTab =
    TERMINAL_TABS.find((tab) => tab.id === activeTab) || TERMINAL_TABS[0];

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#64748b1a_1px,transparent_1px),linear-gradient(to_bottom,#64748b1a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b26_1px,transparent_1px),linear-gradient(to_bottom,#1e293b26_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_70%,transparent_100%)]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute top-16 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/12 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/4 w-80 h-80 bg-purple-500/10 dark:bg-purple-600/12 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-xs font-medium rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm dark:shadow-none dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              Open to Entry-Level DevOps &amp; Cloud Opportunities
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Hi, I&apos;m{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200">
              {PERSONAL_INFO.title}
            </p>

            <p className="mt-3 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {PERSONAL_INFO.subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-900/20 dark:shadow-blue-900/30 transition-all duration-200 cursor-pointer"
              >
                View My Projects
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={downloadResume}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border transition-all duration-200 cursor-pointer text-slate-800 bg-white hover:bg-slate-50 border-slate-300 dark:text-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700/80 dark:hover:border-slate-600"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Download Resume
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-sm transition-colors bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-blue-500/50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:text-white"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-sm transition-colors bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-purple-500/50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:text-white"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0f172a] border border-slate-800 shadow-2xl shadow-slate-900/20 dark:shadow-black/60 overflow-hidden backdrop-blur-sm">
              <div className="flex items-center justify-between px-4 py-3 bg-[#090d16]/90 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-blue-400" />
                  <span>vikas@aws-ec2:~</span>
                </div>
                <div className="w-10" />
              </div>

              <div
                className="flex items-center gap-1.5 px-3 py-2 bg-[#090d16]/60 border-b border-slate-800/80 overflow-x-auto"
                role="tablist"
                aria-label="Terminal commands"
              >
                {TERMINAL_TABS.map((tab) => {
                  const isSelected = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2.5 py-1 text-[11px] font-mono rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 font-mono text-xs sm:text-sm min-h-[210px] space-y-3 leading-relaxed overflow-x-auto">
                <p className="text-slate-400">
                  <span className="text-emerald-400">vikas@aws-ec2</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-blue-400">~</span>$ {currentTab.command}
                </p>

                <div className="space-y-1.5 pl-1 border-l border-slate-800">
                  {currentTab.output.map((line, index) => (
                    <p key={index} className="text-slate-200 pl-2">
                      {line}
                    </p>
                  ))}
                </div>

                <div className="flex items-center gap-1 text-slate-400 pt-2">
                  <span className="text-emerald-400">vikas@aws-ec2</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-blue-400">~</span>$
                  <span className="inline-block w-2 h-4 bg-blue-400 animate-pulse ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
