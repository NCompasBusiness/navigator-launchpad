import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Building2,
  Users,
  Shield,
  Compass,
  CheckCircle2,
  Target,
  Handshake,
  Network,
} from "lucide-react";
import { NavigatorPathway } from "@/components/NavigatorPathway";
import { CredibilityLogos } from "@/components/CredibilityLogos";

export default function Index() {
  return (
    <Layout>
      {/* Hero Section - Synergy Cluster Network Motif */}
      <section className="relative overflow-hidden gradient-navy text-white py-24 lg:py-36">
        {/* Network background decoration */}
        <div className="absolute inset-0 glow-network opacity-50" />

        {/* Floating network nodes decoration */}
        <div className="absolute top-20 left-10 w-4 h-4 rounded-full bg-light-cyan/30 animate-float" />
        <div className="absolute top-40 right-20 w-3 h-3 rounded-full bg-medium-blue/40 animate-float" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-32 left-1/4 w-5 h-5 rounded-full bg-light-cyan/20 animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-20 right-1/3 w-3 h-3 rounded-full bg-medium-blue/30 animate-float" style={{ animationDelay: "1.5s" }} />

        <div className="container relative">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            {/* Central guiding element */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                {/* Outer ring - collaborative nodes */}
                <div className="w-24 h-24 rounded-full border-2 border-light-cyan/30 flex items-center justify-center">
                  {/* Inner core */}
                  <div className="w-14 h-14 rounded-full gradient-accent flex items-center justify-center shadow-glow">
                    <Compass className="w-7 h-7 text-white" />
                  </div>
                </div>
                {/* Surrounding nodes */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-light-cyan shadow-md" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-medium-blue shadow-md" />
                <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-4 h-4 rounded-full bg-light-cyan shadow-md" />
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-4 h-4 rounded-full bg-medium-blue shadow-md" />
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight font-heading">
              Your Collaborative Partner in{" "}
              <span className="text-light-cyan">Human-Centered AI Transformation</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-body">
              The AI Navigator Collective guides organizations through shared journeys of growth,
              building the leadership, structure, and synergy to become truly AI-capable—together,
              with clarity and confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="accent" asChild>
                <Link to="/reserve">
                  Begin Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              >
                <Link to="/membership">Explore Collaborative Pathways</Link>
              </Button>
            </div>

            {/* Credibility Bar */}
            <CredibilityLogos />
          </div>
        </div>
      </section>

      {/* Why This Matters - Human-Centered Guidance */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
              Organizations aspire to harness AI. Few have the collaborative foundation to succeed.
            </h2>
            <div className="text-lg text-cool-gray-foreground leading-relaxed space-y-4 font-body">
              <p>
                AI advances rapidly—but without shared frameworks, coordinated leadership, and
                human-centered guidance, adoption remains fragmented. Teams work in silos.
                Leaders lack common ground. Tools proliferate without meaningful, scalable outcomes.
              </p>
              <p className="text-xl font-semibold text-deep-navy pt-4 font-heading">
                The organizations that will thrive are those building collaborative AI capacity now—together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Is the AI Navigator Collective? - Synergistic Alignment */}
      <section className="py-20 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                A collaborative membership for building lasting, human-AI harmony.
              </h2>
            </div>

            <div className="prose prose-lg max-w-none text-cool-gray-foreground space-y-6 font-body">
              <p className="text-lg leading-relaxed">
                The AI Navigator Collective offers your organization a clear, guided pathway to
                integrate AI into daily work—with empathy, structure, and shared wisdom. Each
                member organization designates a Navigator, an internal leader trained and
                supported to guide your company through The Navigator Pathway, our five-phase
                collaborative transformation journey.
              </p>

              <div className="pt-4">
                <h3 className="text-xl font-semibold text-deep-navy mb-4 font-heading">
                  Your membership journey includes:
                </h3>
                <ul className="space-y-3">
                  {[
                    "A collaborative roadmap for weaving AI into your organizational fabric",
                    "Navigator training aligned with CAIO-level competencies and relational leadership",
                    "Templates, governance models, and workflow redesign kits built for human-AI synergy",
                    "A cross-company learning network for shared wisdom and problem-solving",
                    "Ongoing guidance as technologies, opportunities, and partnerships evolve",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                      <span className="text-base text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-lg font-semibold text-deep-navy pt-4 font-heading">
                The outcome: your organization cultivates internal AI leadership and
                capability—building enduring strength, not external dependency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Tiers - Interconnected Cards */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4 font-heading">
              Collaborative pathways designed for your organization's unique journey.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Trailblazer */}
            <Card className="relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 gradient-accent" />
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-light-cyan/20 flex items-center justify-center group-hover:bg-light-cyan/30 transition-colors">
                  <Compass className="h-7 w-7 text-medium-blue" />
                </div>
                <h3 className="text-2xl font-bold text-deep-navy font-heading">Trailblazer</h3>
                <p className="text-cool-gray-foreground leading-relaxed font-body">
                  For organizations ready to build deep internal capacity through guided
                  collaboration. Your Navigator journeys through The Pathway with CAIO-level
                  certification, dedicated coaching, small-cohort synergy, and structured
                  partnership from the Collective.
                </p>
              </CardContent>
            </Card>

            {/* Wayfinder */}
            <Card className="relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 gradient-accent" />
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-light-cyan/20 flex items-center justify-center group-hover:bg-light-cyan/30 transition-colors">
                  <Network className="h-7 w-7 text-medium-blue" />
                </div>
                <h3 className="text-2xl font-bold text-deep-navy font-heading">Wayfinder</h3>
                <p className="text-cool-gray-foreground leading-relaxed font-body">
                  For organizations seeking a structured, self-directed pathway with flexibility
                  and community support. Your teams follow the Navigator Pathway using
                  collaborative templates, governance models, and office hours for shared guidance.
                </p>
              </CardContent>
            </Card>

            {/* Vanguard */}
            <Card className="relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 gradient-accent" />
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-light-cyan/20 flex items-center justify-center group-hover:bg-light-cyan/30 transition-colors">
                  <Handshake className="h-7 w-7 text-medium-blue" />
                </div>
                <h3 className="text-2xl font-bold text-deep-navy font-heading">Vanguard</h3>
                <p className="text-cool-gray-foreground leading-relaxed font-body">
                  For organizations needing immersive partnership support. Expert Navigators
                  guide your organization through the Pathway directly—facilitating
                  transformation alongside your team every step of the way.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="accent" asChild>
              <Link to="/membership">
                Explore Membership Pathways
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* The Navigator Pathway - Collaborative Pathways */}
      <section className="py-20 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                A collaborative, five-phase journey toward human-AI harmony.
              </h2>
              <p className="text-lg text-cool-gray-foreground max-w-4xl mx-auto leading-relaxed font-body">
                Every member of the AI Navigator Collective embarks on The Navigator Pathway—a
                proven, relational model that weaves human wisdom and AI capabilities into a
                unified way of working. Rather than layering tools onto outdated processes, the
                Pathway rebuilds workflows, decision structures, and team capabilities so AI
                becomes an integrated part of how meaningful work gets done.
              </p>
            </div>

            <NavigatorPathway />

            <div className="bg-card border border-border/50 rounded-collaborative p-6 md:p-8 shadow-collaborative">
              <p className="text-cool-gray-foreground leading-relaxed font-body">
                Across every pathway, Navigators receive full support from the Collective's
                templates, tools, peer learning community, coaching, governance models, workflow
                redesign kits, and ongoing collaborative guidance. Trailblazer members designate
                a Navigator who receives CAIO-level certification and dedicated partnership support.
              </p>
            </div>

            <div className="text-center">
              <Button size="lg" variant="accent" asChild>
                <Link to="/navigator-pathway">
                  Discover the Navigator Pathway
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Works - Synergistic Alignment */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                A collaborative model for lasting organizational transformation.
              </h2>
              <p className="text-lg text-cool-gray-foreground leading-relaxed font-body">
                The AI Navigator Collective succeeds because it centers what truly enables AI to
                create value: human leadership, strong governance, clear workflows, and the
                collaborative capabilities teams need. Instead of chasing tools or isolated
                experiments, organizations follow a proven, five-phase Pathway supported by
                structure, guidance, and community wisdom.
              </p>
              <p className="text-base text-cool-gray-foreground font-body">
                This model strengthens the relational systems that make AI capability
                enduring—independent of shifts in tools or technology trends.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: Target,
                  title: "A proven transformation pathway",
                  description:
                    "The Navigator Pathway aligns people, processes, and technology to build genuine organizational AI capability through collaborative design.",
                },
                {
                  icon: Users,
                  title: "Internal leadership, enduring capacity",
                  description:
                    "Navigator development, certification, and structured support cultivate internal champions who guide capability growth for the long term.",
                },
                {
                  icon: Shield,
                  title: "Evolving guidance and partnership",
                  description:
                    "Membership provides access to updated governance models, workflow redesign templates, and learning communities that grow as AI evolves.",
                },
                {
                  icon: Building2,
                  title: "Built for collaborative strength",
                  description:
                    "This isn't tool-based experimentation—it's the systems, habits, and human-centered competencies that transform how meaningful work gets done.",
                },
              ].map((item) => (
                <Card key={item.title}>
                  <CardContent className="p-6 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-light-cyan/20 flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-medium-blue" />
                    </div>
                    <h3 className="text-lg font-semibold text-deep-navy font-heading">
                      {item.title}
                    </h3>
                    <p className="text-sm text-cool-gray-foreground leading-relaxed font-body">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center pt-4">
              <Button size="default" variant="accent" asChild>
                <Link to="/reserve">
                  Begin your collaborative journey today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve - Human-Centered Guidance */}
      <section className="py-20 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                For organizations ready to build collaborative AI capability.
              </h2>
              <p className="text-lg text-cool-gray-foreground leading-relaxed font-body">
                The AI Navigator Collective is designed for organizations that see AI's potential
                and want a structured, human-centered way to build the internal leadership and
                collaborative capability to use it wisely. These companies aren't starting from
                zero—they're thinking, planning, or experimenting already, and seek to move
                forward with clarity, partnership, and confidence.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-deep-navy font-heading">
                The AI Navigator Collective is ideal for:
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "Organizations with Emerging AI Leadership",
                    description:
                      "Companies where leaders are already exploring AI and want collaborative support, structure, and a clear pathway for capability building.",
                  },
                  {
                    title: "Teams Ready for More Than Experimentation",
                    description:
                      "Organizations with scattered pilots that now need structure, governance, and a coordinated, human-centered approach.",
                  },
                  {
                    title: "Companies That Want AI Capability to Be Internal, Not Outsourced",
                    description:
                      "Leaders who believe the future depends on internal skill-building and collaborative capability—not outsourced projects—and want a guided pathway to get there.",
                  },
                  {
                    title: "Organizations Seeking Partnership in Transformation",
                    description:
                      "Companies ready to move beyond reactive tool adoption and build durable, responsible AI capability through shared journeys.",
                  },
                  {
                    title: "Teams That Need Guidance, Not More Tools",
                    description:
                      "Organizations that want a Pathway, not just products—frameworks, governance, and collaborative support that make AI meaningful.",
                  },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 bg-card border border-border/50 rounded-collaborative p-6 shadow-collaborative"
                  >
                    <CheckCircle2 className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-deep-navy mb-1 font-heading">
                        {item.title}
                      </h4>
                      <p className="text-sm text-cool-gray-foreground font-body">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center pt-4">
              <Button size="lg" variant="accent" asChild>
                <Link to="/membership">
                  Explore Your Membership Pathway
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Cohort Enrollment Promo Band */}
      <section className="py-16 gradient-navy text-white relative overflow-hidden">
        {/* Subtle network glow */}
        <div className="absolute inset-0 glow-network opacity-30" />

        <div className="container text-center relative">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
            Begin your collaborative journey. Cohort enrollment is now open.
          </h2>
          <p className="text-lg text-white/80 mb-6 font-body">
            Summer 2026 and Fall 2026 cohorts are forming now.
          </p>
          <Button size="lg" variant="accent" asChild>
            <Link to="/reserve">
              Reserve Your Spot Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
