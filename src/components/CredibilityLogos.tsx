export function CredibilityLogos() {
  return (
    <div className="flex flex-col items-center gap-4 pt-10">
      <p className="text-sm text-white/70 font-heading">
        Collaborative partners in your journey
      </p>
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
        {/* Walsh University Logo Placeholder */}
        <div className="flex items-center justify-center h-12 px-6 bg-white/5 backdrop-blur-sm rounded-collaborative border border-white/10 hover:bg-white/10 transition-colors">
          <span className="text-sm font-semibold text-white font-heading">
            Walsh University
          </span>
        </div>

        {/* Greater Cleveland Partnership Logo Placeholder */}
        <div className="flex items-center justify-center h-12 px-6 bg-white/5 backdrop-blur-sm rounded-collaborative border border-white/10 hover:bg-white/10 transition-colors">
          <span className="text-sm font-semibold text-white font-heading">
            Greater Cleveland Partnership
          </span>
        </div>
      </div>
    </div>
  );
}
