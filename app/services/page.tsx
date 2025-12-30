import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Cloud,
  Shield,
  Cpu,
  BarChart3,
  Database,
  Network,
  Code,
  HeadphonesIcon,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-20 md:py-32 bg-secondary/30">
          <div className="container mx-auto text-center space-y-6 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">Our Services</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
              Comprehensive IT solutions designed to drive innovation, enhance security, and accelerate your digital
              transformation journey.
            </p>
          </div>
        </section>

        {/* Main Services */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="container mx-auto space-y-16">
            {[
              {
                icon: Cloud,
                title: "Cloud Solutions",
                description:
                  "Transform your infrastructure with scalable, secure cloud services that grow with your business.",
                features: [
                  "Cloud migration and architecture design",
                  "Multi-cloud and hybrid cloud strategies",
                  "Cloud security and compliance",
                  "Cost optimization and monitoring",
                  "Disaster recovery and backup solutions",
                ],
              },
              {
                icon: Shield,
                title: "Cybersecurity Services",
                description:
                  "Protect your business with enterprise-grade security solutions and proactive threat management.",
                features: [
                  "Security assessment and penetration testing",
                  "Endpoint protection and monitoring",
                  "Identity and access management",
                  "Security awareness training",
                  "Incident response and recovery",
                ],
              },
              {
                icon: Cpu,
                title: "IT Consulting",
                description:
                  "Strategic technology consulting to optimize operations and drive business transformation.",
                features: [
                  "IT strategy and roadmap development",
                  "Infrastructure assessment and planning",
                  "Digital transformation consulting",
                  "Technology vendor selection",
                  "IT process optimization",
                ],
              },
              {
                icon: BarChart3,
                title: "Data Analytics",
                description:
                  "Turn your data into actionable insights with advanced analytics and business intelligence.",
                features: [
                  "Data warehouse design and implementation",
                  "Business intelligence dashboards",
                  "Predictive analytics and machine learning",
                  "Data integration and ETL processes",
                  "Real-time analytics and reporting",
                ],
              },
              {
                icon: Database,
                title: "Database Management",
                description: "Ensure optimal performance and reliability of your critical database systems.",
                features: [
                  "Database design and architecture",
                  "Performance tuning and optimization",
                  "Migration and upgrade services",
                  "Backup and disaster recovery",
                  "24/7 monitoring and maintenance",
                ],
              },
              {
                icon: Network,
                title: "Network Infrastructure",
                description:
                  "Build and maintain robust, high-performance network infrastructure for your organization.",
                features: [
                  "Network design and implementation",
                  "SD-WAN and network optimization",
                  "Wireless and LAN solutions",
                  "Network security and firewall management",
                  "Performance monitoring and troubleshooting",
                ],
              },
              {
                icon: Code,
                title: "Custom Software Development",
                description: "Develop tailored software solutions that address your unique business challenges.",
                features: [
                  "Web and mobile application development",
                  "API design and integration",
                  "Legacy system modernization",
                  "Agile development methodology",
                  "Quality assurance and testing",
                ],
              },
              {
                icon: HeadphonesIcon,
                title: "Managed IT Support",
                description: "Comprehensive IT support services to keep your systems running smoothly 24/7.",
                features: [
                  "Help desk and technical support",
                  "Proactive system monitoring",
                  "Patch management and updates",
                  "Asset management and tracking",
                  "SLA-based support agreements",
                ],
              },
            ].map((service, index) => (
              <Card key={index} className="border-2 border-border hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start gap-6">
                    <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-2xl md:text-3xl">{service.title}</CardTitle>
                      <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="ml-20 space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto text-center space-y-6 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Let&apos;s Build Something Great Together</h2>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              Ready to transform your IT infrastructure? Contact us today to discuss how our services can help you
              achieve your business goals.
            </p>
            <Button size="lg" variant="secondary" asChild className="mt-4">
              <Link href="/contact">
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
