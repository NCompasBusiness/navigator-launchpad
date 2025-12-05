import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle, ArrowRight, Users, FileCheck, Rocket } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

export default function Reserve() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    // Organization Information
    organizationName: "",
    websiteUrl: "",
    industry: "",
    address: "",
    workingEnvironment: "",
    workingEnvironmentOther: "",
    staffSize: "",
    revenueSize: "",

    // Primary Decision-Maker
    decisionMakerName: "",
    decisionMakerTitle: "",
    decisionMakerEmail: "",
    decisionMakerPhone: "",

    // Navigator Readiness
    navigatorReadiness: "",
    navigatorCount: "",
    navigatorDepartments: [] as string[],

    // Current AI Context
    aiRelationship: "",
    toolsExperimenting: "",
    opportunities: "",
    barriers: [] as string[],
    goals: "",

    // Cohort & Membership Interest
    cohortPreference: "",
    tierPreference: "",

    // Additional Information
    howHeard: "",
    howHeardOther: "",
    additionalInfo: "",

    // Agreements
    agreementReservation: false,
    agreementFollowUp: false,
    agreementDeposit: false,
    agreementBalance: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleMultiCheckboxChange = (name: string, value: string, checked: boolean) => {
    setFormData((prev) => {
      const currentArray = prev[name as keyof typeof prev] as string[];
      if (checked) {
        return { ...prev, [name]: [...currentArray, value] };
      } else {
        return { ...prev, [name]: currentArray.filter((item) => item !== value) };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate agreements
    if (!formData.agreementReservation || !formData.agreementFollowUp ||
      !formData.agreementDeposit || !formData.agreementBalance) {
      toast({
        title: "Please acknowledge all agreements",
        description: "You must acknowledge all next steps to proceed.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Store in Supabase (you may need to create a new table for reservations)
      const { error } = await supabase.from("reservations").insert({
        organization_name: formData.organizationName,
        website_url: formData.websiteUrl,
        industry: formData.industry,
        address: formData.address,
        working_environment: formData.workingEnvironment === "Other"
          ? formData.workingEnvironmentOther
          : formData.workingEnvironment,
        staff_size: formData.staffSize,
        revenue_size: formData.revenueSize,
        decision_maker_name: formData.decisionMakerName,
        decision_maker_title: formData.decisionMakerTitle,
        decision_maker_email: formData.decisionMakerEmail,
        decision_maker_phone: formData.decisionMakerPhone,
        navigator_readiness: formData.navigatorReadiness,
        navigator_count: formData.navigatorCount,
        navigator_departments: formData.navigatorDepartments,
        ai_relationship: formData.aiRelationship,
        tools_experimenting: formData.toolsExperimenting,
        opportunities: formData.opportunities,
        barriers: formData.barriers,
        goals: formData.goals,
        cohort_preference: formData.cohortPreference,
        tier_preference: formData.tierPreference,
        how_heard: formData.howHeard === "Other" ? formData.howHeardOther : formData.howHeard,
        additional_info: formData.additionalInfo,
      });

      if (error) throw error;

      setIsSubmitted(true);

      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });

      toast({
        title: "Reservation Submitted!",
        description: "We'll be in touch within 4 business days.",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again later or contact our team directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const processSteps = [
    {
      number: "1",
      title: "Submit your reservation form",
      description: "Provide high-level details about your organization, AI readiness, and initial tier interest (Trailblazer or Wayfinder).",
      icon: FileCheck,
    },
    {
      number: "2",
      title: "Meet with our team",
      description: "Our team reviews your submission and schedules a short call to confirm organizational fit, understand your goals, help determine the right tier, identify internal navigators, and finalize your cohort selection.",
      icon: Users,
    },
    {
      number: "3",
      title: "Secure your spot with a deposit",
      description: "A 50% deposit is due upon registration, with the remaining 50% due at the start of your cohort. This confirms your organization's seat and ensures equitable access.",
      icon: CheckCircle,
    },
    {
      number: "4",
      title: "Enrollment & onboarding",
      description: "Receive your welcome kit immediately, then 60 days before your cohort starts, begin official onboarding with portal access, baseline training, and resource guidance.",
      icon: Rocket,
    },
  ];

  if (isSubmitted) {
    return (
      <Layout>
        <section className="py-20 min-h-[80vh] flex items-center bg-cool-gray/20">
          <div className="container">
            <Card className="max-w-2xl mx-auto shadow-lg">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 rounded-full gradient-accent flex items-center justify-center mx-auto mb-6 shadow-glow">
                  <CheckCircle className="h-10 w-10 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-deep-navy mb-4 font-heading">
                  Your Reservation Has Been Received!
                </h1>
                <p className="text-lg text-cool-gray-foreground mb-6 font-body">
                  Thank you for your interest in the AI Navigator Collective. We've received your
                  reservation and will be in touch within <strong className="text-deep-navy">4 business days</strong> to discuss
                  your submission and next steps.
                </p>
                <div className="bg-cool-gray/30 rounded-collaborative p-6 mb-8">
                  <p className="text-sm text-cool-gray-foreground font-body">
                    <strong className="text-deep-navy font-heading">What's Next?</strong><br />
                    Our team will review your submission and reach out to schedule a conversation
                    about your organization's goals, Navigator selection, and cohort fit. Please
                    check your email (including spam folder) for our message.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild variant="accent">
                    <a href="/">Return to Home</a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href="/membership">Explore Collaborative Pathways</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-navy text-white py-20 lg:py-28">
        <div className="absolute inset-0 glow-network opacity-40" />
        <div className="container text-center relative">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in font-heading">
            Reserve Your Spot in the 2026 Cohorts
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 font-body">
            Trailblazer and Wayfinder memberships are now enrolling for Summer 2026 and Fall 2026.
            Cohorts are intentionally limited to ensure high-quality collaborative support and strong peer-learning communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="accent">
              <a href="#reservation-form">Begin Your Journey</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50"
            >
              <a href="#contact">Connect With Our Team</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Who Should Reserve a Spot */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-6 text-center font-heading">
              For Organizations Ready to Build Collaborative AI Capability
            </h2>
            <Card>
              <CardContent className="p-8">
                <p className="text-lg text-cool-gray-foreground mb-6 font-body">
                  This reservation form is for organizations that are ready to:
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Designate 1–4 Navigators (depending on company size and need)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Commit 4–8 hours per week toward building capability</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Use a structured, collaborative operating model</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Strengthen governance, workflows, and leadership alignment</span>
                  </li>
                </ul>
                <div className="bg-cool-gray/30 rounded-collaborative p-6 mb-6">
                  <p className="text-cool-gray-foreground font-body">
                    You don't need to know every detail of your membership yet. Reserving a spot simply
                    starts the process and locks you into cohort consideration.
                  </p>
                </div>
                <Button asChild variant="accent" className="w-full sm:w-auto">
                  <a href="#reservation-form">Reserve Your Spot Now</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What Happens After You Reserve */}
      <section className="py-16 lg:py-20 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-12 text-center font-heading">
              What Happens After You Submit Your Reservation Form
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {processSteps.map((step, index) => (
                <Card key={index} className="group">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center shrink-0 group-hover:shadow-glow transition-shadow">
                        <step.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-medium-blue mb-1 font-heading">Step {step.number}</div>
                        <h3 className="text-xl font-bold text-deep-navy font-heading">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-cool-gray-foreground font-body">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Be Asked to Share */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-8 text-center font-heading">
              What You'll Be Asked to Share
            </h2>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">On the Reservation Form</CardTitle>
                  <CardDescription className="font-body">Information we'll collect today</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Organization basics:</strong> Industry, size, location, primary decision-maker, Navigator selection support needs</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Navigator information:</strong> Number of Navigators, roles, readiness</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Your current AI context:</strong> Pilots, tools, barriers, goals</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Your preferred cohort:</strong> Summer 2026 or Fall 2026</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Your initial pathway interest:</strong> Trailblazer or Wayfinder</span>
                    </li>
                  </ul>
                  <div className="mt-6 p-4 bg-cool-gray/30 rounded-collaborative">
                    <p className="text-sm text-cool-gray-foreground italic font-body">
                      You don't need polished answers—just truthful ones. We'll refine everything with you during your follow-up conversation.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">During Onboarding</CardTitle>
                  <CardDescription className="font-body">Approximately two months before your cohort begins</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-cool-gray-foreground mb-4 font-body">
                    You'll complete a structured onboarding process designed to prepare your leaders,
                    Navigators, and teams for a strong start. During onboarding, we'll ask for:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Navigator confirmations:</strong> Final list of 1–4 Navigators with roles and availability</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Membership profile setup:</strong> Initial workflows or departments to assess</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Leadership alignment:</strong> Executive sponsor and stakeholder confirmation</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Technical considerations:</strong> Existing tools, data systems, and platforms</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-medium-blue shrink-0 mt-0.5" />
                      <span className="font-body"><strong className="font-heading">Scheduling logistics:</strong> Dates for workshops, coaching, and diagnostics</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Reserving Early Matters */}
      <section className="py-16 lg:py-20 bg-cool-gray/20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-8 text-center font-heading">
              Why Reserve Now?
            </h2>
            <Card>
              <CardContent className="p-8">
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Cohorts are capped to maintain quality and collaborative support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Peer learning groups are matched by size, sector, and role</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Early reservation gives your Navigators time to prepare</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Onboarding begins two months before the cohort starts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-medium-blue shrink-0 mt-0.5" />
                    <span className="text-foreground font-body">Reserving a spot is non-binding until deposit is made, but ensures priority placement</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild variant="accent" className="flex-1">
                    <a href="#reservation-form">Reserve Your Spot Today</a>
                  </Button>
                  <Button asChild variant="outline" className="flex-1">
                    <a href="#contact">Connect With Our Team</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Not Sure Which Tier */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-6 font-heading">
              You Don't Have to Choose Your Pathway Today
            </h2>
            <p className="text-lg text-cool-gray-foreground mb-8 font-body">
              Most organizations finalize their pathway (Trailblazer or Wayfinder) during or after the
              follow-up conversation. Use the reservation form to indicate your current leaning, and
              we'll determine the right fit together.
            </p>
            <Button asChild size="lg" variant="accent">
              <a href="#reservation-form">Start Your Reservation</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="reservation-form" className="py-16 lg:py-24 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4 font-heading">
                Reservation Form
              </h2>
              <p className="text-lg text-cool-gray-foreground font-body">
                Complete the form below to reserve your spot in the 2026 AI Navigator Collective
              </p>
            </div>

            <Card>
              <CardContent className="p-8 lg:p-12">
                <form onSubmit={handleSubmit} className="space-y-12">
                  {/* Organization Information */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-deep-navy mb-2 font-heading">Organization Information</h3>
                      <p className="text-sm text-cool-gray-foreground font-body">Tell us about your organization</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="organizationName">Organization Name *</Label>
                        <Input
                          id="organizationName"
                          name="organizationName"
                          required
                          value={formData.organizationName}
                          onChange={handleInputChange}
                          placeholder="Your Organization"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="websiteUrl">Website URL *</Label>
                        <Input
                          id="websiteUrl"
                          name="websiteUrl"
                          type="url"
                          required
                          value={formData.websiteUrl}
                          onChange={handleInputChange}
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry / Sector *</Label>
                      <Select
                        value={formData.industry}
                        onValueChange={(value) => handleSelectChange("industry", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="financial-services">Financial Services</SelectItem>
                          <SelectItem value="professional-services">Professional Services</SelectItem>
                          <SelectItem value="nonprofit">Nonprofit</SelectItem>
                          <SelectItem value="government">Government</SelectItem>
                          <SelectItem value="education">Education</SelectItem>
                          <SelectItem value="technology">Technology</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Address *</Label>
                      <Textarea
                        id="address"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Street address, city, state, ZIP"
                        rows={2}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="workingEnvironment">Working Environment *</Label>
                      <Select
                        value={formData.workingEnvironment}
                        onValueChange={(value) => handleSelectChange("workingEnvironment", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select working environment" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Virtual">Virtual</SelectItem>
                          <SelectItem value="In-person">In-person</SelectItem>
                          <SelectItem value="Hybrid">Hybrid</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {formData.workingEnvironment === "Other" && (
                      <div className="space-y-2">
                        <Label htmlFor="workingEnvironmentOther">Please specify</Label>
                        <Input
                          id="workingEnvironmentOther"
                          name="workingEnvironmentOther"
                          value={formData.workingEnvironmentOther}
                          onChange={handleInputChange}
                          placeholder="Describe your working environment"
                        />
                      </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="staffSize">Organizational Staff Size *</Label>
                        <Select
                          value={formData.staffSize}
                          onValueChange={(value) => handleSelectChange("staffSize", value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select staff size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="<50">&lt;50 staff</SelectItem>
                            <SelectItem value="50-199">50–199 staff</SelectItem>
                            <SelectItem value="200-999">200–999 staff</SelectItem>
                            <SelectItem value="1000+">1,000+ staff</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="revenueSize">Organizational Revenue Size *</Label>
                        <Select
                          value={formData.revenueSize}
                          onValueChange={(value) => handleSelectChange("revenueSize", value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select revenue size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="<1M">&lt;$1M annual revenue</SelectItem>
                            <SelectItem value="1M-5M">$1M-$5M annual revenue</SelectItem>
                            <SelectItem value="5M-10M">$5M-$10M annual revenue</SelectItem>
                            <SelectItem value="10M-50M">$10M-$50M annual revenue</SelectItem>
                            <SelectItem value="50M-500M">$50M-$500M annual revenue</SelectItem>
                            <SelectItem value=">500M">&gt;$500M annual revenue</SelectItem>
                            <SelectItem value="unsure">I am not sure</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Primary Decision-Maker */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-deep-navy mb-2 font-heading">Primary Decision-Maker for This Initiative</h3>
                      <p className="text-sm text-cool-gray-foreground font-body">Who is the main contact for this reservation?</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="decisionMakerName">Name *</Label>
                        <Input
                          id="decisionMakerName"
                          name="decisionMakerName"
                          required
                          value={formData.decisionMakerName}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="decisionMakerTitle">Title *</Label>
                        <Input
                          id="decisionMakerTitle"
                          name="decisionMakerTitle"
                          required
                          value={formData.decisionMakerTitle}
                          onChange={handleInputChange}
                          placeholder="Chief Technology Officer"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="decisionMakerEmail">Email *</Label>
                        <Input
                          id="decisionMakerEmail"
                          name="decisionMakerEmail"
                          type="email"
                          required
                          value={formData.decisionMakerEmail}
                          onChange={handleInputChange}
                          placeholder="john@example.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="decisionMakerPhone">Phone *</Label>
                        <Input
                          id="decisionMakerPhone"
                          name="decisionMakerPhone"
                          type="tel"
                          required
                          value={formData.decisionMakerPhone}
                          onChange={handleInputChange}
                          placeholder="+1 (234) 567-890"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Navigator Readiness */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-deep-navy mb-2 font-heading">Navigator Readiness</h3>
                      <p className="text-sm text-cool-gray-foreground font-body">Tell us about your internal Navigator candidates</p>
                    </div>

                    <div className="space-y-2">
                      <Label>What best describes your current Navigator readiness? *</Label>
                      <RadioGroup
                        value={formData.navigatorReadiness}
                        onValueChange={(value) => handleSelectChange("navigatorReadiness", value)}
                        required
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="identified" id="identified" />
                          <Label htmlFor="identified" className="font-normal cursor-pointer">
                            We already have ideal candidates for our internal navigator identified
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="potential" id="potential" />
                          <Label htmlFor="potential" className="font-normal cursor-pointer">
                            We have potential candidates for internal navigator(s) but need help finalizing
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="need-guidance" id="need-guidance" />
                          <Label htmlFor="need-guidance" className="font-normal cursor-pointer">
                            We need guidance selecting Navigator(s)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="unsure" id="unsure" />
                          <Label htmlFor="unsure" className="font-normal cursor-pointer">
                            Unsure
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="navigatorCount">How many Navigators do you anticipate designating? *</Label>
                      <Select
                        value={formData.navigatorCount}
                        onValueChange={(value) => handleSelectChange("navigatorCount", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select number" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                          <SelectItem value="4-5">4-5</SelectItem>
                          <SelectItem value="not-sure">Not sure yet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>What departments or teams might your Navigator(s) represent? *</Label>
                      <p className="text-sm text-muted-foreground mb-3">Check all that apply</p>
                      <div className="space-y-3">
                        {["Operations", "IT / Data / Software Development", "HR / People", "Finance",
                          "Customer Service / CX", "Program / Service Delivery", "Strategy / Transformation", "Other"].map((dept) => (
                            <div key={dept} className="flex items-center space-x-2">
                              <Checkbox
                                id={dept}
                                checked={formData.navigatorDepartments.includes(dept)}
                                onCheckedChange={(checked) =>
                                  handleMultiCheckboxChange("navigatorDepartments", dept, checked as boolean)
                                }
                              />
                              <Label htmlFor={dept} className="font-normal cursor-pointer">
                                {dept}
                              </Label>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>

                  {/* Current AI Context */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-deep-navy mb-2 font-heading">Your Current AI Context</h3>
                      <p className="text-sm text-cool-gray-foreground font-body">Help us understand where you are in your AI journey</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="aiRelationship">How would you describe your organization's current relationship with AI? *</Label>
                      <Select
                        value={formData.aiRelationship}
                        onValueChange={(value) => handleSelectChange("aiRelationship", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="not-sure">Not sure where to start</SelectItem>
                          <SelectItem value="early-exploration">Early exploration, no formal pilots</SelectItem>
                          <SelectItem value="informal-use">Using AI tools informally across teams</SelectItem>
                          <SelectItem value="company-wide">Adopted company-wide AI tools, without specific pilots or goals</SelectItem>
                          <SelectItem value="early-pilots">Running 1–2 early pilots</SelectItem>
                          <SelectItem value="multiple-pilots">Multiple pilots across departments</SelectItem>
                          <SelectItem value="clear-vision">Clear AI vision but inconsistent implementation</SelectItem>
                          <SelectItem value="none">None of the above / not sure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="toolsExperimenting">What tools or platforms are teams experimenting with today?</Label>
                      <Textarea
                        id="toolsExperimenting"
                        name="toolsExperimenting"
                        value={formData.toolsExperimenting}
                        onChange={handleInputChange}
                        placeholder="e.g., ChatGPT, Microsoft Copilot, custom AI solutions..."
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="opportunities">What opportunities or use cases are you most interested in exploring?</Label>
                      <Textarea
                        id="opportunities"
                        name="opportunities"
                        value={formData.opportunities}
                        onChange={handleInputChange}
                        placeholder="Describe the AI opportunities you want to pursue..."
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>What barriers or challenges are you currently facing around AI? *</Label>
                      <p className="text-sm text-muted-foreground mb-3">Check all that apply</p>
                      <div className="space-y-3">
                        {[
                          "Lack of structure or alignment",
                          "No internal leadership capacity",
                          "Lack of or unclear governance, policy, or risk protocols",
                          "Siloed experimentation",
                          "Limited technical support",
                          "Workflow gaps",
                          "Data access or quality issues",
                          "Change management concerns",
                          "Fear of job loss",
                          "Not sure where to start",
                          "Other"
                        ].map((barrier) => (
                          <div key={barrier} className="flex items-center space-x-2">
                            <Checkbox
                              id={barrier}
                              checked={formData.barriers.includes(barrier)}
                              onCheckedChange={(checked) =>
                                handleMultiCheckboxChange("barriers", barrier, checked as boolean)
                              }
                            />
                            <Label htmlFor={barrier} className="font-normal cursor-pointer">
                              {barrier}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="goals">What are your goals for joining the Collective? *</Label>
                      <Textarea
                        id="goals"
                        name="goals"
                        required
                        value={formData.goals}
                        onChange={handleInputChange}
                        placeholder="Share your goals and what you hope to achieve..."
                        rows={4}
                      />
                    </div>
                  </div>

                  {/* Cohort & Membership Interest */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-deep-navy mb-2 font-heading">Cohort & Membership Interest</h3>
                      <p className="text-sm text-cool-gray-foreground font-body">Select your preferences</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cohortPreference">Which cohort are you interested in? *</Label>
                      <Select
                        value={formData.cohortPreference}
                        onValueChange={(value) => handleSelectChange("cohortPreference", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select cohort" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Summer 2026">Summer 2026</SelectItem>
                          <SelectItem value="Fall 2026">Fall 2026</SelectItem>
                          <SelectItem value="Winter 2027">Winter 2027</SelectItem>
                          <SelectItem value="Either">Either / earliest available</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tierPreference">Which membership tier are you leaning toward? *</Label>
                      <Select
                        value={formData.tierPreference}
                        onValueChange={(value) => handleSelectChange("tierPreference", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select tier" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Trailblazer">Trailblazer</SelectItem>
                          <SelectItem value="Wayfinder">Wayfinder</SelectItem>
                          <SelectItem value="Unsure">Unsure — help us decide</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-deep-navy mb-2 font-heading">Additional Information</h3>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="howHeard">How did you hear about the AI Navigator Collective? *</Label>
                      <Select
                        value={formData.howHeard}
                        onValueChange={(value) => handleSelectChange("howHeard", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Referral">Referral</SelectItem>
                          <SelectItem value="Partner organization">Partner organization</SelectItem>
                          <SelectItem value="Webinar or conference">Webinar or conference</SelectItem>
                          <SelectItem value="Social media">Social media</SelectItem>
                          <SelectItem value="Email outreach">Email outreach</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {formData.howHeard === "Other" && (
                      <div className="space-y-2">
                        <Label htmlFor="howHeardOther">Please specify</Label>
                        <Input
                          id="howHeardOther"
                          name="howHeardOther"
                          value={formData.howHeardOther}
                          onChange={handleInputChange}
                          placeholder="How did you hear about us?"
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="additionalInfo">Anything else we should know as we review your reservation?</Label>
                      <Textarea
                        id="additionalInfo"
                        name="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={handleInputChange}
                        placeholder="Share any additional context or questions..."
                        rows={4}
                      />
                    </div>
                  </div>

                  {/* Agreement on Next Steps */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-deep-navy mb-2 font-heading">Agreement on Next Steps</h3>
                      <p className="text-sm text-cool-gray-foreground font-body">Please acknowledge the following to proceed</p>
                    </div>

                    <div className="space-y-4 bg-cool-gray/20 p-6 rounded-collaborative">
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="agreementReservation"
                          checked={formData.agreementReservation}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange("agreementReservation", checked as boolean)
                          }
                          required
                        />
                        <Label htmlFor="agreementReservation" className="font-normal cursor-pointer leading-relaxed">
                          I understand that submitting this form starts the reservation process but does not guarantee placement.
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="agreementFollowUp"
                          checked={formData.agreementFollowUp}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange("agreementFollowUp", checked as boolean)
                          }
                          required
                        />
                        <Label htmlFor="agreementFollowUp" className="font-normal cursor-pointer leading-relaxed">
                          I understand a follow-up conversation is required before enrollment is confirmed.
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="agreementDeposit"
                          checked={formData.agreementDeposit}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange("agreementDeposit", checked as boolean)
                          }
                          required
                        />
                        <Label htmlFor="agreementDeposit" className="font-normal cursor-pointer leading-relaxed">
                          I understand that, upon acceptance, a 50% deposit is required to secure our organization's cohort seat.
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="agreementBalance"
                          checked={formData.agreementBalance}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange("agreementBalance", checked as boolean)
                          }
                          required
                        />
                        <Label htmlFor="agreementBalance" className="font-normal cursor-pointer leading-relaxed">
                          I understand the remaining balance is due at the start of our cohort.
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6">
                    <Button
                      type="submit"
                      variant="accent"
                      className="w-full text-lg py-6"
                      disabled={isSubmitting}
                      size="lg"
                    >
                      {isSubmitting ? "Submitting Reservation..." : "Submit Reservation"}
                    </Button>
                    <p className="text-sm text-cool-gray-foreground text-center mt-4 font-body">
                      By submitting this form, you agree to be contacted by our team within 4 business days.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 lg:py-20 bg-cool-gray/20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-6 font-heading">
              Have Questions?
            </h2>
            <p className="text-lg text-cool-gray-foreground mb-8 font-body">
              Our team is here to help you determine if the AI Navigator Collective is the right
              fit for your organization. Schedule a conversation to discuss your collaborative journey.
            </p>
            <Button asChild size="lg" variant="outline">
              <a href="mailto:info@navigatorcollective.com">Connect With Our Team</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
