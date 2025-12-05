import {
  Target,
  Search,
  FileText,
  Rocket,
  TrendingUp,
  Compass,
} from "lucide-react";

const phases = [
  {
    number: 1,
    title: "Readiness & Alignment",
    description:
      "Build shared understanding across leaders and teams. Establish where AI fits, where it doesn't, and how the organization will journey forward together.",
    icon: Target,
  },
  {
    number: 2,
    title: "Opportunity Mapping",
    description:
      "Map workflows, surface bottlenecks, and identify high-value opportunities using a collaborative, rigorous evaluation framework.",
    icon: Search,
  },
  {
    number: 3,
    title: "Planning & Governance",
    description:
      "Develop a clear, responsible implementation pathway—including workflow design, role shifts, training needs, data requirements, and governance guardrails.",
    icon: FileText,
  },
  {
    number: 4,
    title: "Implementation & Integration",
    description:
      "Execute pilots, redesign processes, and guide teams in integrating AI into daily work. Early wins emerge as workflows stabilize and collaboration deepens.",
    icon: Rocket,
  },
  {
    number: 5,
    title: "Continuous Evolution",
    description:
      "Build lasting capability through ongoing skill development, workflow refinement, governance updates, and performance tracking—growing stronger together.",
    icon: TrendingUp,
  },
];

export function NavigatorPathway() {
  return (
    <div className="space-y-8">
      {/* Desktop: Horizontal Timeline with Curved Connectors */}
      <div className="hidden lg:block">
        <div className="relative">
          {/* Curved connecting line - organic feel */}
          <svg
            className="absolute top-12 left-0 right-0 h-2 overflow-visible"
            style={{ marginLeft: "3rem", marginRight: "3rem" }}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(195 80% 55% / 0.3)" />
                <stop offset="25%" stopColor="hsl(210 70% 45% / 0.8)" />
                <stop offset="50%" stopColor="hsl(195 80% 55% / 1)" />
                <stop offset="75%" stopColor="hsl(210 70% 45% / 0.8)" />
                <stop offset="100%" stopColor="hsl(195 80% 55% / 0.3)" />
              </linearGradient>
            </defs>
            <path
              d="M 0,4 Q 25%,0 50%,4 T 100%,4"
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              className="w-full"
              style={{ width: "100%" }}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="grid grid-cols-5 gap-4">
            {phases.map((phase) => (
              <div key={phase.number} className="relative group">
                {/* Phase Number Circle - Node in the network */}
                <div className="flex justify-center mb-6">
                  <div className="relative z-10">
                    {/* Outer glow ring */}
                    <div className="absolute inset-0 w-24 h-24 rounded-full bg-light-cyan/20 scale-110 group-hover:scale-125 transition-transform duration-500" />
                    {/* Main node */}
                    <div className="relative w-24 h-24 rounded-full gradient-accent flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow duration-300">
                      <div className="text-center">
                        <phase.icon className="h-8 w-8 text-white mx-auto mb-1" />
                        <div className="text-xs font-bold text-white font-heading">
                          Phase {phase.number}
                        </div>
                      </div>
                    </div>
                    {/* Small connector nodes */}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-light-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-medium-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Phase Content */}
                <div className="text-center space-y-2">
                  <h3 className="font-semibold text-sm text-deep-navy leading-tight font-heading">
                    {phase.title}
                  </h3>
                  <p className="text-xs text-cool-gray-foreground leading-relaxed font-body">
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Vertical Timeline with Curved Connectors */}
      <div className="lg:hidden space-y-6">
        {phases.map((phase, index) => (
          <div key={phase.number} className="relative">
            {/* Curved connecting line */}
            {index < phases.length - 1 && (
              <svg
                className="absolute left-6 top-16 w-1 overflow-visible"
                style={{ height: "calc(100% + 0.5rem)" }}
              >
                <defs>
                  <linearGradient
                    id={`vertLineGradient${phase.number}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="hsl(210 70% 45% / 0.8)" />
                    <stop offset="50%" stopColor="hsl(195 80% 55% / 0.6)" />
                    <stop offset="100%" stopColor="hsl(210 70% 45% / 0.4)" />
                  </linearGradient>
                </defs>
                <path
                  d="M 2,0 Q 6,25% 2,50% T 2,100%"
                  fill="none"
                  stroke={`url(#vertLineGradient${phase.number})`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ height: "100%" }}
                />
              </svg>
            )}

            <div className="flex gap-4">
              {/* Phase Number Circle - Node */}
              <div className="relative z-10 flex-shrink-0">
                <div className="relative">
                  {/* Subtle glow */}
                  <div className="absolute inset-0 w-12 h-12 rounded-full bg-light-cyan/20 scale-125" />
                  {/* Main node */}
                  <div className="relative w-12 h-12 rounded-full gradient-accent flex items-center justify-center shadow-lg">
                    <phase.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Phase Content */}
              <div className="flex-1 pt-1 pb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-medium-blue font-heading">
                    Phase {phase.number}
                  </span>
                </div>
                <h3 className="font-semibold text-base text-deep-navy mb-2 font-heading">
                  {phase.title}
                </h3>
                <p className="text-sm text-cool-gray-foreground leading-relaxed font-body">
                  {phase.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Central compass icon to reinforce guidance theme */}
      <div className="flex justify-center pt-4">
        <div className="flex items-center gap-2 text-cool-gray-foreground">
          <Compass className="w-5 h-5 text-medium-blue" />
          <span className="text-sm font-medium font-heading">
            Guided transformation at every step
          </span>
        </div>
      </div>
    </div>
  );
}
