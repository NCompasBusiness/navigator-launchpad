import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, HelpCircle } from "lucide-react";

const faqs = [
  {
    category: "Membership & Pricing",
    questions: [
      {
        question: "How much does membership cost?",
        answer: (
          <div className="space-y-4 font-body">
            <p>
              <strong className="font-heading">
                Trailblazer membership is $35,000.
              </strong>{" "}
              It includes weekly 1:1 Navigator coaching, CAIO-aligned Navigator
              Certification through Walsh University, small-cohort leadership
              development, priority access to technical partners, guided support
              through all five phases of the Navigator Pathway, enhanced
              industry-specific use case guidance, and grant-funded AI training
              for your entire organization.
            </p>
            <p>
              <strong className="font-heading">
                Wayfinder membership is $15,000.
              </strong>{" "}
              It includes monthly 1:1 Navigator coaching, full access to the
              Navigator Pathway tools and frameworks, readiness and opportunity
              assessments, workflow mapping and redesign templates, enhanced
              industry use case guidance, access to peer learning communities,
              and grant-funded baseline AI training for staff.
            </p>
            <p>
              During your follow-up conversation, we'll walk through both
              pathways together and help you determine which is the right fit
              for your goals.
            </p>
          </div>
        ),
      },
      {
        question: "What's included in every membership?",
        answer: (
          <div className="space-y-4 font-body">
            <p>Every organization—regardless of pathway—receives:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>AI Readiness Assessment</li>
              <li>Opportunity assessment & ROI prioritization</li>
              <li>Customized, industry-specific use cases</li>
              <li>Navigator training and 1:1 coaching</li>
              <li>Quick-win design and pilot support</li>
              <li>Workflow redesign kits</li>
              <li>Governance templates and operational playbooks</li>
              <li>Peer learning communities</li>
              <li>Grant-funded AI training access</li>
              <li>
                A complete AI implementation plan that your organization can
                build on over time
              </li>
            </ul>
            <p>
              Trailblazer members receive more intensive coaching and Navigator
              Certification; Wayfinder members lead more of the work internally
              using structured tools and monthly support.
            </p>
          </div>
        ),
      },
    ],
  },
  {
    category: "Enrollment, Cohorts & Payment",
    questions: [
      {
        question: "Why do you enroll organizations in cohorts?",
        answer:
          "Cohorts allow organizations to begin at the same time and progress through the Pathway with structured pacing. This ensures coaching and training are coordinated, predictable, and timely. Cohorts also create strong peer learning communities—groups structured by organizational size, industry, and Navigator role—so your Navigators learn alongside peers facing similar challenges and opportunities.",
      },
      {
        question: "What is the payment schedule?",
        answer: (
          <ul className="list-disc pl-5 space-y-1 font-body">
            <li>
              A 50% deposit is due after your reservation is accepted to secure
              a spot in your chosen cohort.
            </li>
            <li>The remaining 50% is due at the start of your cohort.</li>
            <li>
              We cover payment details and timelines during your enrollment
              conversation.
            </li>
          </ul>
        ),
      },
      {
        question: "What happens after we reserve a spot?",
        answer: (
          <div className="space-y-4 font-body">
            <p>
              After you submit your reservation form, we schedule a follow-up
              conversation to confirm fit, answer questions, discuss your goals,
              and finalize pathway and cohort selection. Once you submit your
              deposit, your cohort seat is officially secured.
            </p>
            <p>
              Onboarding begins approximately two months before your cohort
              start date. This includes Navigator confirmation, leadership
              preparation, early access to training, scheduling assessments, and
              setting up your internal readiness activities.
            </p>
          </div>
        ),
      },
    ],
  },
  {
    category: "Navigators & Internal Roles",
    questions: [
      {
        question: "How many Navigators should we designate?",
        answer:
          "Most organizations select 1–4 Navigators. Organizations with under 100 staff usually designate 1–2 Navigators, while organizations with 200 or more staff often designate 3 Navigators so different functions participate in capability building. The number depends on your organization's size, capacity, and the complexity of the changes you plan to make with AI. We will help you determine the right structure for your context.",
      },
      {
        question: "Who makes the best Navigators?",
        answer: (
          <div className="space-y-4 font-body">
            <p>
              The strongest Navigators tend to be people who sit at the
              intersection of goals, workflows, and cross-functional
              decision-making. Ideal candidates often come from:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Strategy roles (visibility into organization-wide priorities)</li>
              <li>
                Operations roles (deep understanding of workflows and
                bottlenecks)
              </li>
              <li>
                HR or People roles (insight into skills, culture, and change
                management)
              </li>
              <li>
                IT roles (for larger companies, or where technical alignment
                matters)
              </li>
            </ul>
            <p>
              Strong Navigators are: curious, systems thinkers, collaborative,
              trusted, good communicators, comfortable with technology, and
              skilled at navigating internal dynamics. They do not need
              technical backgrounds—just the ability to lead structured work and
              build alignment across teams.
            </p>
          </div>
        ),
      },
      {
        question: "What if we're not sure who should be our Navigators?",
        answer: (
          <div className="space-y-4 font-body">
            <p>
              That's completely normal. During your follow-up call, we'll talk
              through potential candidates and help you evaluate fit based on
              role alignment, influence, availability, and the workflows you
              want to strengthen.
            </p>
            <p>Here's a simple checklist to guide early thinking:</p>
            <div className="bg-cool-gray/30 p-4 rounded-collaborative">
              <h4 className="font-semibold mb-2 font-heading text-deep-navy">
                Navigator Selection Checklist
              </h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Works in strategy, operations, HR/people, or IT</li>
                <li>
                  Understands organizational priorities and how work gets done
                </li>
                <li>Has cross-functional trust and influence</li>
                <li>Comfortable with technology and learning new tools</li>
                <li>Curious, adaptive, reliable, communicative</li>
                <li>
                  Can dedicate 4–8 hours per week available to lead
                  capability-building
                </li>
              </ul>
            </div>
            <p>We'll refine your list together.</p>
          </div>
        ),
      },
      {
        question: "Do Navigators need a technical background?",
        answer:
          "No. Navigators do not need deep technical expertise. The Collective provides templates, frameworks, coaching, and step-by-step tools to guide them through the technical aspects at the right level.",
      },
      {
        question: "What if we're worried Navigators will get certified and leave?",
        answer: (
          <div className="space-y-4 font-body">
            <p>
              This is a very common concern. What we see in practice is that
              Navigators typically feel more valued and more committed once
              their role becomes clearer and more strategic. Their influence
              increases, their connection to leadership strengthens, and their
              work becomes more meaningful.
            </p>
            <p>
              Many organizations also use tuition reimbursement agreements or
              professional development retention agreements, where employees who
              receive training above a certain investment agree to remain for a
              set period (often 12–24 months) or repay a portion if they leave
              sooner. Your company may already have a similar policy in place.
            </p>
          </div>
        ),
      },
    ],
  },
  {
    category: "Organizational Readiness & Fit",
    questions: [
      {
        question:
          "Are we ready for the Collective if we're at the very beginning of AI adoption?",
        answer:
          "Yes. You do not need existing pilots or advanced tools to be ready. The Pathway begins with readiness, alignment, and shared language. What matters most is your commitment to building internal capability, not your starting point.",
      },
      {
        question: "What if we've already started experimenting with AI?",
        answer:
          "That's great. Many organizations join with early experimentation underway. The Pathway helps you evaluate what's working, strengthen governance, reduce risk, and bring structure to efforts that may currently be isolated or inconsistent.",
      },
      {
        question: "Will this overwhelm our teams?",
        answer:
          "No. The Pathway is intentionally designed to reduce chaos. Navigators receive pacing guidance, coaching, ready-to-use templates, and implementation tools so the work feels structured, manageable, and aligned with your existing priorities.",
      },
    ],
  },
  {
    category: "Results, Timeline & Year-Two Participation",
    questions: [
      {
        question: "How long does it take to see results?",
        answer:
          "Most organizations see early wins within 8–12 weeks, typically through quick-win pilots and early workflow redesigns. As you progress, you'll experience clearer governance, faster decision-making, and stronger cross-functional alignment.",
      },
      {
        question: "What happens after Year 1?",
        answer: (
          <div className="space-y-4 font-body">
            <p>
              Most organizations continue with the Collective in Year 2, usually
              at a different membership pathway that reflects the capability
              they've already built. Continuing membership gives your Navigators
              and your organization ongoing access to the most up-to-date tools,
              governance models, workflow redesign guidance, peer learning
              communities, training resources, and coaching as AI evolves.
            </p>
            <p>
              The goal in Year 2 is continuity and consistency—maintaining and
              strengthening the capability you built in Year 1, not starting
              over or expanding departments.
            </p>
          </div>
        ),
      },
      {
        question: "Do we need to renew membership each year?",
        answer:
          "Yes. AI is evolving quickly, and organizations that stay in the Collective maintain alignment with the latest advances in governance, workflow design, and responsible implementation. Continued membership ensures you don't lose momentum.",
      },
    ],
  },
  {
    category: "Other Questions",
    questions: [
      {
        question: "Do you replace AI vendors?",
        answer:
          "No. The Collective strengthens your internal capability so you can evaluate, select, and work with technology partners more effectively.",
      },
      {
        question: "Is this training-only?",
        answer:
          "No. Training is just one component. The Collective provides assessments, implementation guidance, governance support, workflow redesign, coaching, and structured tools that help you build capability—not just knowledge.",
      },
    ],
  },
];

export default function FAQ() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-navy text-white py-20 lg:py-24">
        <div className="absolute inset-0 glow-network opacity-40" />
        <div className="container text-center relative">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-light-cyan/20 flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-light-cyan" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in font-heading">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto font-body">
            Everything organizations want to know before joining the Collective.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container max-w-4xl">
          {faqs.map((category) => (
            <div key={category.category} className="mb-12">
              <h2 className="text-2xl font-bold text-deep-navy mb-6 font-heading">
                {category.category}
              </h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${category.category}-${index}`}
                    className="border border-border/50 rounded-collaborative px-4 bg-card shadow-collaborative"
                  >
                    <AccordionTrigger className="text-left text-deep-navy hover:no-underline font-heading font-semibold">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-cool-gray-foreground font-body leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cool-gray/30">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-deep-navy mb-4 font-heading">
            Ready to begin your collaborative journey?
          </h2>
          <p className="text-cool-gray-foreground mb-8 max-w-xl mx-auto font-body">
            Reserve your spot in the 2026 cohort today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="accent" asChild>
              <Link to="/reserve">
                Reserve Your Spot
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">Connect With Our Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
