import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Cloud, Shield, Cpu, BarChart3, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                Transforming Businesses Through <span className="text-primary">Technology</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
                We deliver cutting-edge IT solutions and consulting services that drive innovation, enhance security,
                and accelerate digital transformation for modern enterprises.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-base" asChild>
                  <Link href="/contact">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-base bg-transparent" asChild>
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Core Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Comprehensive IT solutions tailored to meet your business needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Cloud,
                  title: "Cloud Solutions",
                  description: "Scalable cloud infrastructure and migration services for seamless operations.",
                },
                {
                  icon: Shield,
                  title: "Cybersecurity",
                  description: "Advanced security measures to protect your data and digital assets.",
                },
                {
                  icon: Cpu,
                  title: "IT Consulting",
                  description: "Strategic technology consulting to optimize your IT infrastructure.",
                },
                {
                  icon: BarChart3,
                  title: "Data Analytics",
                  description: "Transform raw data into actionable insights for better decisions.",
                },
              ].map((service, index) => (
                <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-6 space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-balance">Why Choose TechSolutions?</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We combine deep technical expertise with a client-first approach to deliver exceptional results that
                  drive your business forward.
                </p>
                <div className="space-y-4">
                  {[
                    "Expert team with 15+ years of industry experience",
                    "24/7 dedicated support and monitoring",
                    "Customized solutions for your unique needs",
                    "Proven track record with Fortune 500 companies",
                    "Cutting-edge technology and best practices",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
                <Button asChild className="mt-4">
                  <Link href="/about">
                    Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative">
                <img
                  src="/modern-tech-workspace-with-professionals.jpg"
                  alt="Tech workspace"
                  className="rounded-lg object-cover w-full aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto text-center space-y-6 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to Transform Your Business?</h2>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              Let&apos;s discuss how our IT solutions can help you achieve your goals and drive innovation in your
              organization.
            </p>
            <Button size="lg" variant="secondary" asChild className="mt-4">
              <Link href="/contact">
                Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
