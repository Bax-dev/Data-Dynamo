import { InteractiveHero } from '@/components/index/interactive-hero-backgrounds';
import { BackgroundPaths } from '@/components/index/background-paths';
import { Casestudy5 } from '@/components/index/casestudy-5';
import Bucket from '@/components/index/bucket';
import { FAQSection } from '@/components/index/faq-section';
import { Footer } from '@/components/index/footer';
import DigitalSerenity from '@/components/index/digital-serenity';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section id="home">
        <InteractiveHero
          brandName="DATA DYNAMO"
          heroTitle="Cloud Intelligence Evolved"
          heroDescription="Advanced AWS solutions for enterprise transformation and scalability"
        />
      </section>

      {/* Mission, Vision, Goals Section */}
      <section id="about">
        <BackgroundPaths title="Our Mission" />
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="flex flex-col gap-4">
              <div className="text-5xl font-bold text-primary mb-2">01</div>
              <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                Empower organizations with innovative AWS cloud solutions that drive growth, efficiency, and digital transformation across all industries.
              </p>
            </div>

            {/* Vision */}
            <div className="flex flex-col gap-4">
              <div className="text-5xl font-bold text-secondary mb-2">02</div>
              <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                Be the most trusted AWS partner, recognized globally for delivering cutting-edge cloud solutions that enable businesses to scale beyond limits.
              </p>
            </div>

            {/* Goal */}
            <div className="flex flex-col gap-4">
              <div className="text-5xl font-bold text-primary mb-2">03</div>
              <h3 className="text-2xl font-bold text-foreground">Our Goal</h3>
              <p className="text-muted-foreground leading-relaxed">
                Deliver measurable value through cloud excellence, security, and continuous innovation while maintaining the highest standards of service quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <div className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Partner with experts who understand your business and deliver solutions that matter
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'AWS Expertise',
                description: 'Certified AWS partners with deep knowledge across all services and best practices'
              },
              {
                title: 'Proven Track Record',
                description: 'Successfully delivered 500+ cloud transformation projects globally'
              },
              {
                title: '24/7 Support',
                description: 'Round-the-clock technical support and monitoring for your peace of mind'
              },
              {
                title: 'Cost Optimization',
                description: 'Reduce infrastructure costs by 30-40% through intelligent optimization'
              },
              {
                title: 'Security First',
                description: 'Enterprise-grade security with full compliance to GDPR, HIPAA, and SOC 2'
              },
              {
                title: 'Future Ready',
                description: 'Leverage latest AWS innovations for competitive advantage'
              }
            ].map((item, idx) => (
              <div key={idx} className="p-6 border border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
                <div className="text-3xl font-bold text-primary mb-3">✓</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive AWS solutions tailored to your business needs
            </p>
          </div>
        </div>

        <Casestudy5
          featuredCasestudy={{
            logo: "https://api.dicebear.com/7.x/initials/svg?seed=DD",
            company: "Cloud Infrastructure",
            tags: "AWS ARCHITECTURE / ENTERPRISE",
            title: "Scalable Cloud Infrastructure",
            subtitle: "Build resilient, auto-scaling infrastructure.",
            image: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&q=80",
            link: "#",
          }}
          casestudies={[
            {
              logo: "https://api.dicebear.com/7.x/initials/svg?seed=ML",
              company: "Data & Analytics",
              tags: "AI & ML / DATA SOLUTIONS",
              title: "Data-Driven Analytics",
              subtitle: "Transform data into actionable insights.",
              image: "https://images.unsplash.com/photo-1677442d019cecf8f6a3a0a70f3a1f8f?w=800&q=80",
              link: "#",
            },
            {
              logo: "https://api.dicebear.com/7.x/initials/svg?seed=SQ",
              company: "Security & Compliance",
              tags: "SECURITY / COMPLIANCE",
              title: "Enterprise Security",
              subtitle: "Protect your data with advanced frameworks.",
              image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
              link: "#",
            },
          ]}
        />
      </section>

      {/* Features Section */}
      <section id="solutions" className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4">
              Key Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What makes our solutions stand out
            </p>
          </div>

          <Bucket />
        </div>
      </section>

      {/* Text Showcase Section */}
      <DigitalSerenity
        title="Transform Your Business"
        description="Leverage cutting-edge cloud technology to unlock new possibilities, accelerate growth, and drive innovation across your organization."
      />

      {/* FAQ Section */}
      <section id="contact">
        <FAQSection />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
