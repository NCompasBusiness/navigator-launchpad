import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Target,
  Search,
  FileText,
  Rocket,
  TrendingUp,
  Check,
  Users,
  Shield,
  Building2,
  Compass,
} from "lucide-react";

const phases = [
  {
    number: 1,
    title: "Readiness & Alignment",
    subtitle: "Build shared understanding across leaders and teams.",
    description:
      "Organizations start by establishing a common foundation—clarity about what AI is, where it fits, and what the organization needs to be successful.",
    icon: Target,
    includes: [
      "Baseline literacy and governance education",
      "AI current state and readiness assessment",
      "Leadership alignment and shared language",
      "Workflow + data foundation evaluation",
      "Identification of early risks and safeguards",
      "Identification of industry-specific use cases and opportunities",
      "Guidance for internal leadership and departmental-level conversations",
      "Access to baseline AI-literacy training across your organization",
    ],
    outcome:
      "A clear, shared understanding of how the organization will move forward together.",
  },
  {
    number: 2,
    title: "Opportunity Identification & Prioritization",
    subtitle: "Find the highest-value opportunities.",
    description:
      "Teams map workflows, identify bottlenecks, and evaluate use cases using a simple but rigorous impact framework.",
    icon: Search,
    includes: [
      "Refined AI use cases for your organization",
      "Workflow mapping and diagnostics",
      "Opportunity scoring tools",
      "Guidance for internal leadership and departmental-level conversations",
      "Identification of organizational training and role-specific upskilling needs",
      "Feasibility + ROI evaluation",
      "Near-term quick wins vs. long-term investments",
    ],
    outcome:
      "A prioritized opportunity portfolio rooted in real operational needs—not hype.",
  },
  {
    number: 3,
    title: "Planning, Governance & Preparedness",
    subtitle:
      "Turn priorities into an actionable, responsible implementation plan.",
    description:
      "Governance is built after opportunities—not before—so policies enable progress rather than restrict it.",
    icon: FileText,
    includes: [
      "1-year AI Capability plan",
      "30/60/90 implementation planning",
      "Governance standards and risk protocols",
      "Data requirements and technical considerations",
      "Role shifts, training needs, and workflow changes",
    ],
    outcome:
      "A complete, responsible implementation plan for your highest-value opportunities.",
  },
  {
    number: 4,
    title: "Implementation, Workflow Redesign & Role Integration",
    subtitle: "Experience meaningful shifts in how work gets done.",
    description:
      "Organizations launch pilots, refine workflows, reduce friction, and help teams integrate AI into daily operations.",
    icon: Rocket,
    includes: [
      "Pilot implementation support",
      "Workflow redesign kits",
      "Troubleshooting tools + coaching",
      "Change management support and tools",
      "Integration guidance across teams",
      "Access to vetted technical partners as needed",
    ],
    outcome:
      "Early wins, stabilized workflows, and strong organizational momentum.",
  },
  {
    number: 5,
    title: "Capability Enhancement & Continuous Evolution",
    subtitle:
      "Build durable capability that evolves with the organization.",
    description:
      "Teams strengthen governance, refine workflows, and adopt ongoing practices that maintain capability long-term.",
    icon: TrendingUp,
    includes: [
      "Continuous improvement routines",
      "Ongoing access to most up-to-date AI advancements",
      "Output validation + monitoring",
      "Prompt + automation refinement",
      "Governance updates",
      "Training and onboarding processes",
    ],
    outcome:
      "An organization that can adapt, mature, and extend its AI capability over time.",
  },
];

export default function NavigatorPathway() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-navy text-white py-20 lg:py-28">
        <div className="absolute inset-0 glow-network opacity-40" />
        <div className="container text-center relative">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-light-cyan/20 flex items-center justify-center">
              <Compass className="w-8 h-8 text-light-cyan" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in font-heading">
            The Navigator Pathway
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-body">
            A collaborative, five-phase framework that aligns leaders,
            redesigns workflows, establishes governance, and equips teams to
            integrate AI confidently and responsibly—together.
          </p>
        </div>
      </section>

      {/* What is the Navigator Pathway? */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                A proven, five-phase transformation model at the core of every
                membership.
              </h2>
            </div>

            <div className="prose prose-lg max-w-none text-cool-gray-foreground space-y-6 font-body">
              <p className="text-lg leading-relaxed">
                The Navigator Pathway is the foundational model every member
                organization uses to build AI capability. It is grounded in
                research on the most common reasons organizations struggle with
                AI adoption—including misaligned leadership, unclear workflows,
                inconsistent governance, and lack of internal capacity. The
                Pathway blends human intelligence and artificial intelligence
                into one adaptive operating system by strengthening leadership,
                redesigning workflows, establishing governance standards, and
                building internal technical and operational capability.
              </p>

              <p className="text-lg font-semibold text-deep-navy font-heading">
                It is not tool-first, training-first, or pilot-first. It's
                capability-first and human-first, ensuring your organization can
                implement AI responsibly and scale it sustainably.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why the Pathway Works */}
      <section className="py-20 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy text-center mb-12 font-heading">
              Why the Pathway Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-light-cyan/20 flex items-center justify-center">
                    <Users className="h-6 w-6 text-medium-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy font-heading">
                    It creates internal leadership capacity.
                  </h3>
                  <p className="text-sm text-cool-gray-foreground leading-relaxed font-body">
                    Navigators become the organization's AI leaders, trained and
                    supported to drive capability-building from within.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-light-cyan/20 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-medium-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy font-heading">
                    It builds systems that last.
                  </h3>
                  <p className="text-sm text-cool-gray-foreground leading-relaxed font-body">
                    Governance, workflows, and decision-making are strengthened
                    so AI integrates into how work gets done—not layered on top.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-light-cyan/20 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-medium-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy font-heading">
                    It reduces risk and scattered experimentation.
                  </h3>
                  <p className="text-sm text-cool-gray-foreground leading-relaxed font-body">
                    A structured, sequenced model keeps teams aligned, focused
                    on high-value opportunities, and supported through
                    implementation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* The Five Phases */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-16">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4 font-heading">
                The Five Phases
              </h2>
              <p className="text-lg text-cool-gray-foreground font-body">
                Your collaborative journey through the Navigator Pathway.
              </p>
            </div>

            {phases.map((phase) => (
              <Card key={phase.number}>
                <CardContent className="p-8 md:p-10 space-y-6">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full gradient-accent flex items-center justify-center shadow-lg">
                        <phase.icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <div className="text-sm font-semibold text-medium-blue mb-2 font-heading">
                          Phase {phase.number}
                        </div>
                        <h3 className="text-2xl font-bold text-deep-navy mb-2 font-heading">
                          {phase.title}
                        </h3>
                        <p className="text-lg font-semibold text-deep-navy/80 mb-3 font-heading">
                          {phase.subtitle}
                        </p>
                        <p className="text-cool-gray-foreground leading-relaxed font-body">
                          {phase.description}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-deep-navy font-heading">
                          This phase includes:
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {phase.includes.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check className="h-4 w-4 text-medium-blue shrink-0 mt-0.5" />
                              <span className="text-sm text-cool-gray-foreground font-body">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-cool-gray/30 p-4 rounded-collaborative">
                        <p className="text-sm font-body">
                          <span className="font-semibold text-deep-navy font-heading">
                            Outcome:{" "}
                          </span>
                          <span className="text-cool-gray-foreground">
                            {phase.outcome}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Along the Pathway */}
      <section className="py-20 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                Every Navigator receives structured support throughout the
                Pathway.
              </h2>
            </div>

            <Card>
              <CardContent className="p-8 space-y-6">
                <p className="text-lg text-cool-gray-foreground font-body">
                  Across all pathways, Navigators receive:
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Group-based and 1:1 coaching",
                    "AI readiness and opportunity assessments",
                    "Customized industry-specific use cases",
                    "Workflow templates + governance kits",
                    "Implementation playbooks and troubleshooting guides",
                    "Peer learning communities by size, industry, and role",
                    "Grant-funded training access",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="text-foreground font-body">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-cool-gray/30 p-6 rounded-collaborative mt-6">
                  <p className="text-foreground font-body">
                    <span className="font-semibold font-heading">
                      Trailblazer Navigators
                    </span>{" "}
                    also receive CAIO-aligned certification and more intensive
                    coaching.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="text-center pt-4">
              <Button size="lg" variant="accent" asChild>
                <Link to="/membership">
                  Explore Collaborative Pathways
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What Organizations Achieve */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                The Pathway strengthens your entire operating system.
              </h2>
              <p className="text-lg text-cool-gray-foreground font-body">
                Organizations that complete the Pathway achieve:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Internal AI leadership and capability—not dependency",
                "Clear governance that reduces risk and increases confidence",
                "Workflow improvements that remove friction and increase throughput",
                "A sequenced set of early wins that demonstrate real value",
                "A comprehensive AI implementation plan",
                "Stronger cross-functional collaboration",
                "A repeatable system for evaluating and integrating future AI tools and capabilities",
              ].map((achievement) => (
                <Card key={achievement}>
                  <CardContent className="p-6 flex items-start gap-3">
                    <Check className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium font-body">
                      {achievement}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center pt-4">
              <Button size="lg" variant="accent" asChild>
                <Link to="/reserve">
                  Reserve Your Spot
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Get Started */}
      <section className="relative overflow-hidden py-20 gradient-navy text-white">
        <div className="absolute inset-0 glow-network opacity-30" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-heading">
              Enrollment is now open for the Summer and Fall 2026 cohorts.
            </h2>
            <p className="text-lg text-white/90 font-body">
              Trailblazer and Wayfinder memberships are currently enrolling for
              Summer 2026 and Fall 2026. Only 50 spots are available for each
              membership level.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="accent" asChild>
                <Link to="/reserve">
                  Reserve Your Spot Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              >
                <Link to="/contact">Connect With Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
