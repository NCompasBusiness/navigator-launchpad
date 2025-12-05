import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Check,
  ArrowRight,
  Star,
  Users,
  Compass,
  Building2,
  Clock,
  Target,
  Shield,
  BookOpen,
  TrendingUp,
  Network,
  Handshake,
} from "lucide-react";

export default function Membership() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-navy text-white py-20 lg:py-28">
        {/* Network glow background */}
        <div className="absolute inset-0 glow-network opacity-40" />

        <div className="container text-center relative">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-light-cyan/20 flex items-center justify-center">
              <Network className="w-8 h-8 text-light-cyan" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in font-heading">
            Collaborative Pathways for Building AI Capability
          </h1>
          <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed mb-8 font-body">
            Trailblazer and Wayfinder memberships are now enrolling for the
            Summer 2026 and Fall 2026 cohorts. All pathways follow The Navigator
            Pathway and include coaching, assessments, industry-specific
            guidance, and collaborative support.
          </p>
          <Button size="lg" variant="accent" asChild>
            <Link to="/reserve">
              Begin Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* The Membership Model */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                A collaborative membership model for lasting transformation.
              </h2>
              <p className="text-lg text-cool-gray-foreground leading-relaxed font-body">
                Every organization in the Collective builds capability through
                The Navigator Pathway, a structured five-phase model that
                strengthens governance, redesigns workflows, and equips teams to
                use AI responsibly and effectively—together.
              </p>
              <p className="text-base text-deep-navy font-semibold font-heading">
                What varies by pathway is the level of guidance, support,
                coaching, and facilitation your Navigator receives.
              </p>
            </div>

            <div className="space-y-4 pt-6">
              <h3 className="text-xl font-semibold text-deep-navy font-heading">
                Every membership journey includes:
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "The Navigator Pathway: full access to the five-phase collaborative transformation model",
                  "1:1 Navigator coaching: personalized support for implementation, troubleshooting, and leadership development",
                  "AI Readiness & Opportunity Assessments: tools that surface quick wins and highest-value opportunities",
                  "Industry-Specific Use Cases: tailored guidance based on your sector and operational context",
                  "Peer Learning Communities: curated groups by organization size, industry, function, and role",
                  "Governance templates & workflow redesign kits: structured tools for durable, responsible capability",
                  "Operational playbooks & prioritization models: resources to plan, sequence, and sustain AI capability",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 bg-cool-gray/30 p-4 rounded-collaborative"
                  >
                    <Check className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground font-body">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center pt-4">
              <Button size="lg" variant="outline" asChild>
                <Link to="#tiers">Compare Collaborative Pathways</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section id="tiers" className="py-20 bg-cool-gray/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Trailblazer */}
            <Card className="relative overflow-hidden border-2 border-medium-blue shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-1.5 gradient-accent" />
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="gradient-accent text-white text-sm font-medium px-4 py-1 rounded-full flex items-center gap-1 font-heading">
                  <Star className="h-3 w-3" /> Flagship Pathway
                </span>
              </div>
              <CardHeader className="text-center pb-4 pt-10">
                <div className="w-16 h-16 rounded-full bg-light-cyan/20 flex items-center justify-center mx-auto mb-4">
                  <Compass className="h-8 w-8 text-medium-blue" />
                </div>
                <CardTitle className="text-3xl text-deep-navy font-heading">
                  Trailblazer
                </CardTitle>
                <CardDescription className="text-cool-gray-foreground pt-2 font-body">
                  For organizations committed to building strong internal AI
                  leadership through guided collaboration. Your Navigator
                  receives CAIO-aligned certification, structured coaching, and
                  dedicated partnership support.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-deep-navy mb-3 font-heading">
                    Includes everything in all pathways, plus:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "1:1 Navigator coaching & strategic partnership",
                      "CAIO-aligned Navigator Certification (through Walsh University)",
                      "Small-cohort leadership development",
                      "Priority access to vetted technical partners",
                      "Guided support through all five Pathway phases",
                      "Enhanced industry-specific use case guidance",
                      "Grant-funded AI training for your organization",
                    ].map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-medium-blue shrink-0 mt-0.5" />
                        <span className="text-sm text-cool-gray-foreground font-body">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-cool-gray/30 p-4 rounded-collaborative">
                  <p className="text-xs font-semibold text-deep-navy mb-1 font-heading">
                    Best for:
                  </p>
                  <p className="text-xs text-cool-gray-foreground font-body">
                    Organizations with emerging internal AI leaders who can
                    guide cross-functional capability building with dedicated
                    training and collaborative support.
                  </p>
                </div>

                <Button asChild className="w-full" variant="accent">
                  <Link to="/reserve">Reserve a Trailblazer Spot</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Wayfinder */}
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 gradient-accent" />
              <CardHeader className="text-center pb-4 pt-6">
                <div className="w-16 h-16 rounded-full bg-light-cyan/20 flex items-center justify-center mx-auto mb-4">
                  <Network className="h-8 w-8 text-medium-blue" />
                </div>
                <CardTitle className="text-3xl text-deep-navy font-heading">
                  Wayfinder
                </CardTitle>
                <CardDescription className="text-cool-gray-foreground pt-2 font-body">
                  For organizations building AI capability with structure and
                  flexibility. Teams follow The Navigator Pathway using
                  collaborative templates, frameworks, and coaching designed for
                  self-directed capability growth.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-deep-navy mb-3 font-heading">
                    Includes:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Group-based and 1:1 Navigator coaching",
                      "Full access to Navigator Pathway tools and frameworks",
                      "AI readiness + opportunity assessments",
                      "Workflow mapping templates + redesign kits",
                      "Enhanced industry-specific guidance",
                      "Access to technical partners and assistance",
                      "Grant-funded AI training for your team",
                      "Peer Learning Communities (industry, size, role)",
                      "Optional upgrade: Navigator Certification",
                    ].map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-medium-blue shrink-0 mt-0.5" />
                        <span className="text-sm text-cool-gray-foreground font-body">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-cool-gray/30 p-4 rounded-collaborative">
                  <p className="text-xs font-semibold text-deep-navy mb-1 font-heading">
                    Best for:
                  </p>
                  <p className="text-xs text-cool-gray-foreground font-body">
                    Teams exploring AI who need structure, clarity, and
                    collaborative support on their transformation journey.
                  </p>
                </div>

                <Button asChild className="w-full" variant="outline">
                  <Link to="/reserve">Reserve a Wayfinder Spot</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Vanguard */}
            <Card className="relative overflow-hidden opacity-90">
              <div className="absolute top-0 left-0 right-0 h-1 bg-cool-gray" />
              <CardHeader className="text-center pb-4 pt-6">
                <div className="w-16 h-16 rounded-full bg-cool-gray/50 flex items-center justify-center mx-auto mb-4">
                  <Handshake className="h-8 w-8 text-cool-gray-foreground" />
                </div>
                <CardTitle className="text-3xl text-deep-navy font-heading">
                  Vanguard
                </CardTitle>
                <CardDescription className="text-cool-gray-foreground pt-2 font-body">
                  <span className="inline-block bg-medium-blue/10 text-medium-blue text-xs font-semibold px-2 py-1 rounded mb-2 font-heading">
                    Coming Soon
                  </span>
                  <br />
                  For organizations needing immersive partnership led by expert
                  Navigators. A Fractional Navigator guides implementation
                  internally and coordinates with technical partners on your
                  behalf.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-deep-navy mb-3 font-heading">
                    Includes:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Fractional Navigator leading capability-building internally",
                      "Workflow mapping + opportunity portfolio creation",
                      "Governance design + implementation",
                      "Hands-on partnership across all phases",
                      "Access to all tools, templates, and communities",
                    ].map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-cool-gray-foreground shrink-0 mt-0.5" />
                        <span className="text-sm text-cool-gray-foreground font-body">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-cool-gray/30 p-4 rounded-collaborative">
                  <p className="text-xs font-semibold text-deep-navy mb-1 font-heading">
                    Best for:
                  </p>
                  <p className="text-xs text-cool-gray-foreground font-body">
                    Organizations needing accelerated capability-building with
                    limited internal bandwidth. Vanguard memberships open
                    January 2027.
                  </p>
                </div>

                <Button asChild className="w-full" variant="secondary">
                  <Link to="/reserve">Join the Vanguard Waitlist</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What Members Can Expect */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                Your Navigators guide transformation from within.
              </h2>
              <p className="text-lg text-cool-gray-foreground leading-relaxed font-body">
                Each member organization designates 1-4 Navigators who
                participate in Collective programming and lead internal
                capability-building using The Navigator Pathway.
              </p>
            </div>

            <Card>
              <CardContent className="p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-light-cyan/20 flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-medium-blue" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-deep-navy mb-2 font-heading">
                      Time Commitment
                    </h3>
                    <p className="text-cool-gray-foreground font-body">
                      Navigators dedicate roughly 4-8 hours per week to
                      strengthening organizational AI capability through:
                    </p>
                  </div>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-16">
                  {[
                    "Leading readiness and opportunity assessments",
                    "Mapping workflows and identifying high-value opportunities",
                    "Supporting operational planning and governance development",
                    "Coordinating pilots and workflow redesign",
                    "Guiding teams in integrating AI into daily work",
                    "Applying industry-specific use cases and structured tools",
                    "Participating in peer learning communities",
                    "Using templates and redesign kits to guide internal change",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-medium-blue shrink-0 mt-0.5" />
                      <span className="text-sm text-cool-gray-foreground font-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-cool-gray/20">
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-light-cyan/20 flex items-center justify-center">
                    <Compass className="h-6 w-6 text-medium-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy font-heading">
                    Trailblazers
                  </h3>
                  <p className="text-sm text-cool-gray-foreground leading-relaxed font-body">
                    Participate in 6-hour AI Collective workshops (2x for first
                    3 months, monthly thereafter), where they're guided through
                    implementing AI transformation while earning their Chief AI
                    Officer Certification through Walsh University.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-cool-gray/20">
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-light-cyan/20 flex items-center justify-center">
                    <Network className="h-6 w-6 text-medium-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy font-heading">
                    Wayfinders
                  </h3>
                  <p className="text-sm text-cool-gray-foreground leading-relaxed font-body">
                    Participate in monthly group-based and 1:1 coaching calls,
                    where they are guided through implementing the Navigator
                    Pathway in their own organizations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What Every Member Receives */}
      <section className="py-20 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                What every organization receives—regardless of pathway.
              </h2>
              <p className="text-lg text-cool-gray-foreground leading-relaxed max-w-3xl mx-auto font-body">
                As part of the AI Navigator Collective, every member
                organization receives a complete set of assessments, frameworks,
                tools, and collaborative support to build lasting AI capability
                from within.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: Target,
                  title: "AI Readiness Assessment",
                  description:
                    "A full evaluation of your current workflows, data maturity, governance gaps, operational risks, and organizational alignment.",
                },
                {
                  icon: TrendingUp,
                  title: "Opportunity Assessment & ROI Prioritization",
                  description:
                    "Identification of your highest-value use cases, feasibility analysis, and a sequenced set of quick-win opportunities.",
                },
                {
                  icon: BookOpen,
                  title: "Customized, Industry-Specific Use Cases",
                  description:
                    "Tailored examples and applied guidance based on your sector, operating model, and workflow patterns.",
                },
                {
                  icon: Users,
                  title: "Navigator Training & Coaching",
                  description:
                    "Grant-funded access to training, templates, redesign kits, governance models, and structured coaching for internal capability-building.",
                },
                {
                  icon: Compass,
                  title: "Quick-Win Design & Implementation Support",
                  description:
                    "Guidance for identifying, sequencing, and launching early pilots that demonstrate value and build momentum.",
                },
                {
                  icon: Shield,
                  title: "A Comprehensive AI Implementation Plan",
                  description:
                    "A full plan covering workflow redesign, governance guardrails, roles and responsibilities, training requirements, and operational sequencing.",
                },
                {
                  icon: Building2,
                  title: "Peer Learning Communities",
                  description:
                    "Access to cross-company learning groups organized by organization size, industry, job function, and Navigator role.",
                },
                {
                  icon: TrendingUp,
                  title: "A Repeatable Capability System",
                  description:
                    "Templates, frameworks, and operational models your organization can reuse as AI evolves and new teams come online.",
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
              <Button size="lg" variant="accent" asChild>
                <Link to="/reserve">
                  Begin Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Cohort Enrollment */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy font-heading">
                Enrollment is now open for Summer 2026 and Fall 2026 cohorts.
              </h2>
              <p className="text-xl font-semibold text-medium-blue font-heading">
                Only 50 total Trailblazer and Wayfinder memberships will be
                accepted across both cohorts.
              </p>
            </div>

            <Card>
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-deep-navy font-heading">
                  Why Cohorts?
                </h3>
                <p className="text-cool-gray-foreground leading-relaxed font-body">
                  Cohorts ensure that organizations move through the early
                  stages of capability-building with the right level of
                  structure, pacing, and collaborative support. Cohort-based
                  enrollment allows us to:
                </p>

                <ul className="space-y-4">
                  {[
                    "Align organizations on a shared start date for assessments, early wins, and implementation planning",
                    "Form strong peer learning communities matched by organization size, industry, and Navigator role",
                    "Deliver Navigator coaching and development in a coordinated, high-impact sequence",
                    "Maintain consistent momentum as members progress through the Pathway together",
                    "Ensure every Navigator receives timely, relevant guidance based on where they are in the journey",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                      <span className="text-foreground font-body">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-cool-gray/30 p-6 rounded-collaborative mt-6">
                  <p className="text-lg font-semibold text-deep-navy font-heading">
                    The result: organizations don't just adopt AI—they build
                    capability alongside peers facing similar challenges and
                    opportunities.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="text-center pt-4">
              <Button size="lg" variant="accent" asChild>
                <Link to="/reserve">
                  Reserve Your Spot Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
