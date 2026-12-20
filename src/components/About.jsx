import { useState } from 'react';
import { Camera, Cpu, Globe, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function About() {
  const [photoSrc, setPhotoSrc] = useState(PERSONAL_INFO.profileImage);
  const [imgError, setImgError] = useState(false);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPhotoSrc(reader.result);
      setImgError(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="about"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/60 bg-white/50 dark:bg-slate-950/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="About Me"
          title="Background & Focus"
          subtitle="MCA graduate building a strong foundation in Linux administration, AWS cloud infrastructure, and DevOps practices."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center rounded-2xl p-6 sm:p-10 bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-[#0f172a]/70 dark:border-slate-800">
          <div className="md:col-span-4 flex flex-col items-center">
            <label
              className="relative group cursor-pointer block"
              title="Click to preview your photo"
            >
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/10 via-slate-100 to-purple-500/10 dark:from-blue-600/20 dark:via-[#090d16] dark:to-purple-600/20 border-2 border-slate-300 dark:border-slate-700 group-hover:border-blue-500/60 transition-colors shadow-lg dark:shadow-xl flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={photoSrc}
                    alt={PERSONAL_INFO.name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 select-none">
                      {PERSONAL_INFO.initials}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <Camera className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      Click to load photo
                    </span>
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
            <p className="mt-3 text-center text-xs text-slate-500">
              {imgError
                ? 'Click frame to preview your photo'
                : PERSONAL_INFO.name}
            </p>
          </div>

          <div className="md:col-span-8 space-y-6">
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              {PERSONAL_INFO.about}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 dark:bg-[#090d16]/70 dark:border-slate-800/80">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 dark:bg-[#090d16]/70 dark:border-slate-800/80">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Languages
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                    {PERSONAL_INFO.languages.join(', ')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 dark:bg-[#090d16]/70 dark:border-slate-800/80">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Focus
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                    {PERSONAL_INFO.focus}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
