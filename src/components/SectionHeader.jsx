export default function SectionHeader({ badge, title, subtitle }) {
  return (
    <div className="mb-12 text-center">
      <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-blue-500/10 text-blue-700 border border-blue-500/20 dark:text-blue-400">
        {badge}
      </span>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl mx-auto mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
