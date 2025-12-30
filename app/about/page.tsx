import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Users, Zap, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-20 md:py-32 bg-secondary/30">
          <div className="container mx-auto text-center space-y-6 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">About TechSolutions</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
              We&apos;re a team of passionate technologists dedicated to helping businesses harness the power of
              technology to achieve their goals and stay competitive in the digital age.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <Card className="border-2 border-primary/20">
                <CardContent className="p-8 space-y-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower businesses with innovative technology solutions that drive growth, enhance efficiency,
                    and create lasting competitive advantages in an ever-evolving digital landscape.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20">
                <CardContent className="p-8 space-y-4">
                  <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                  <h2 className="text-2xl font-bold">Our Vision</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the most trusted technology partner for businesses worldwide, recognized for our expertise,
                    innovation, and unwavering commitment to client success.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-center text-balance">Our Story</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2010, TechSolutions began with a simple yet powerful vision: to bridge the gap between
                  cutting-edge technology and practical business solutions. What started as a small team of five
                  passionate engineers has grown into a thriving organization of over 150 technology professionals.
                </p>
                <p>
                  Over the years, we&apos;ve had the privilege of working with businesses across various industries,
                  from startups to Fortune 500 companies. Our journey has been marked by continuous learning,
                  adaptation, and an unwavering commitment to delivering excellence.
                </p>
                <p>
                  Today, we stand as a trusted partner for organizations seeking to navigate the complexities of digital
                  transformation. Our success is measured not just in the solutions we deliver, but in the lasting
                  relationships we build and the tangible impact we create for our clients.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Core Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Award,
                  title: "Excellence",
                  description:
                    "We strive for excellence in every project, delivering quality that exceeds expectations.",
                },
                {
                  icon: Users,
                  title: "Collaboration",
                  description: "We work closely with our clients as true partners to achieve shared success.",
                },
                {
                  icon: Zap,
                  title: "Innovation",
                  description: "We embrace new technologies and approaches to solve complex challenges.",
                },
                {
                  icon: Target,
                  title: "Integrity",
                  description: "We operate with honesty, transparency, and ethical practices in all interactions.",
                },
              ].map((value, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="p-6 space-y-4 text-center">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "150+", label: "Team Members" },
                { value: "500+", label: "Projects Completed" },
                { value: "15+", label: "Years Experience" },
                { value: "98%", label: "Client Satisfaction" },
              ].map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-4xl md:text-5xl font-bold">{stat.value}</div>
                  <div className="text-primary-foreground/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
