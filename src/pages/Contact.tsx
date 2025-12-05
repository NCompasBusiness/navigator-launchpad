import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contacts").insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        organization: formData.organization || null,
        subject: formData.subject,
        message: formData.message,
      });

      if (error) throw error;

      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });

      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 2 business days.",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again later or email us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
                  Thank You for Reaching Out!
                </h1>
                <p className="text-lg text-cool-gray-foreground mb-6 font-body">
                  We've received your message and will get back to you within{" "}
                  <strong className="text-deep-navy">2 business days</strong>.
                  Please check your email (including spam folder) for our
                  response.
                </p>
                <div className="bg-cool-gray/30 rounded-collaborative p-6 mb-8">
                  <p className="text-sm text-cool-gray-foreground font-body">
                    <strong className="text-deep-navy font-heading">
                      Need immediate assistance?
                    </strong>
                    <br />
                    Feel free to email us directly at{" "}
                    <a
                      href="mailto:info@navigatorcollective.com"
                      className="text-medium-blue hover:underline"
                    >
                      info@navigatorcollective.com
                    </a>
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild variant="accent">
                    <Link to="/">Return to Home</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/faq">View FAQ</Link>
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
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-light-cyan/20 flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-light-cyan" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in font-heading">
            Connect With Us
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto font-body">
            Have questions about the AI Navigator Collective? We're here to
            guide you. Reach out and our team will get back to you promptly.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              <Card className="group">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full gradient-accent flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-shadow">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy mb-2 font-heading">
                    Email Us
                  </h3>
                  <a
                    href="mailto:info@navigatorcollective.com"
                    className="text-medium-blue hover:text-deep-navy transition-colors font-body"
                  >
                    info@navigatorcollective.com
                  </a>
                </CardContent>
              </Card>

              <Card className="group">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full gradient-accent flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-shadow">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy mb-2 font-heading">
                    Call Us
                  </h3>
                  <a
                    href="tel:+1234567890"
                    className="text-medium-blue hover:text-deep-navy transition-colors font-body"
                  >
                    +1 (234) 567-890
                  </a>
                </CardContent>
              </Card>

              <Card className="group">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full gradient-accent flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-shadow">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy mb-2 font-heading">
                    Location
                  </h3>
                  <p className="text-cool-gray-foreground font-body">
                    United States
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 lg:py-20 bg-cool-gray/30">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4 font-heading">
                Send Us a Message
              </h2>
              <p className="text-lg text-cool-gray-foreground font-body">
                Fill out the form below and we'll get back to you within 2
                business days.
              </p>
            </div>

            <Card>
              <CardContent className="p-8 lg:p-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-heading">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="font-body"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-heading">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="font-body"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-heading">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (234) 567-890"
                        className="font-body"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="organization" className="font-heading">
                        Organization
                      </Label>
                      <Input
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        placeholder="Your Organization"
                        className="font-body"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="font-heading">
                      Subject *
                    </Label>
                    <Select
                      value={formData.subject}
                      onValueChange={(value) =>
                        handleSelectChange("subject", value)
                      }
                      required
                    >
                      <SelectTrigger className="font-body">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="General Inquiry">
                          General Inquiry
                        </SelectItem>
                        <SelectItem value="Membership Information">
                          Membership Information
                        </SelectItem>
                        <SelectItem value="Cohort Enrollment">
                          Cohort Enrollment
                        </SelectItem>
                        <SelectItem value="Partnership Opportunities">
                          Partnership Opportunities
                        </SelectItem>
                        <SelectItem value="Technical Support">
                          Technical Support
                        </SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-heading">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="How can we help you on your collaborative journey?"
                      rows={6}
                      className="font-body"
                    />
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      variant="accent"
                      className="w-full text-lg py-6"
                      disabled={isSubmitting}
                      size="lg"
                    >
                      {isSubmitting ? "Sending Message..." : "Send Message"}
                    </Button>
                    <p className="text-sm text-cool-gray-foreground text-center mt-4 font-body">
                      By submitting this form, you agree to be contacted by our
                      team.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-6 font-heading">
              Looking for Quick Answers?
            </h2>
            <p className="text-lg text-cool-gray-foreground mb-8 font-body">
              Check out our FAQ page for answers to commonly asked questions
              about the AI Navigator Collective, membership pathways, and
              enrollment process.
            </p>
            <Button asChild size="lg" variant="outline">
              <Link to="/faq">View FAQ</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
