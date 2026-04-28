import { InteractiveHero } from '@/components/index/interactive-hero-backgrounds';
import { BackgroundPaths } from '@/components/index/background-paths';
import { Casestudy5 } from '@/components/index/casestudy-5';
import Bucket from '@/components/index/bucket';
import { FAQSection } from '@/components/index/faq-section';
import { Footer } from '@/components/index/footer';
import DigitalSerenity from '@/components/index/digital-serenity';
import { IndustriesOrbit } from '@/components/index/industries-orbit';
import { DeliveryRhythm } from '@/components/index/delivery-rhythm';
import Image from 'next/image';
import type { IconType } from 'react-icons';
import { FaAws, FaTrophy, FaHeadset } from 'react-icons/fa';
import { TbCoinFilled, TbShieldLockFilled, TbRocket } from 'react-icons/tb';

interface WhyChooseItem {
  title: string;
  description: string;
  icon: IconType;
}

const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: 'AWS Expertise',
    description: 'Certified AWS partners with deep knowledge across all services and best practices',
    icon: FaAws,
  },
  {
    title: 'Proven Track Record',
    description: 'Successfully delivered 500+ cloud transformation projects globally',
    icon: FaTrophy,
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock technical support and monitoring for your peace of mind',
    icon: FaHeadset,
  },
  {
    title: 'Cost Optimization',
    description: 'Reduce infrastructure costs by 30-40% through intelligent optimization',
    icon: TbCoinFilled,
  },
  {
    title: 'Security First',
    description: 'Enterprise-grade security with full compliance to GDPR, HIPAA, and SOC 2',
    icon: TbShieldLockFilled,
  },
  {
    title: 'Future Ready',
    description: 'Leverage latest AWS innovations for competitive advantage',
    icon: TbRocket,
  },
];

const SERVICES_IMAGE = '/images/services.jpg'

export default function Home() {
  return (
    <div className="w-full bg-[linear-gradient(180deg,transparent_0%,rgb(0_0_0_/_0.24)_100%)]">
      {/* Hero Section */}
      <section id="home">
        <InteractiveHero
          brandName="DATA DYNAMO"
          heroTitle="Cloud Intelligence Evolved"
          heroDescription="Advanced AWS solutions engineered for enterprise transformation and scalability — secure cloud architecture, real-time data analytics, AI/ML, and DevOps automation, all delivered by certified AWS partners committed to measurable outcomes for your business."
        />
      </section>

      {/* Mission, Vision, Goals Section */}
      <section id="about">
        <BackgroundPaths title="Our Mission">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-primary/20 bg-black/35 p-6 text-left backdrop-blur-md">
              <div className="mb-3 text-4xl font-bold text-primary">01</div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">Our Mission</h3>
              <p className="leading-relaxed text-muted-foreground">
                Empower organizations with innovative AWS cloud solutions that drive growth, efficiency, and digital transformation across all industries.
              </p>
            </div>

            <div className="rounded-2xl border border-secondary/20 bg-black/35 p-6 text-left backdrop-blur-md">
              <div className="mb-3 text-4xl font-bold text-secondary">02</div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">Our Vision</h3>
              <p className="leading-relaxed text-muted-foreground">
                Be the most trusted AWS partner, recognized globally for delivering cutting-edge cloud solutions that enable businesses to scale beyond limits.
              </p>
            </div>

            <div className="rounded-2xl border border-primary/20 bg-black/35 p-6 text-left backdrop-blur-md">
              <div className="mb-3 text-4xl font-bold text-primary">03</div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">Our Goal</h3>
              <p className="leading-relaxed text-muted-foreground">
                Deliver measurable value through cloud excellence, security, and continuous innovation while maintaining the highest standards of service quality.
              </p>
            </div>
          </div>
        </BackgroundPaths>
      </section>

      {/* Why Choose Us */}
      <div className="py-20 bg-gradient-to-b from-transparent via-background to-primary/10">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="text-center lg:text-left">
              <h2 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl md:text-6xl">
                Why Choose Us
              </h2>
              <p className="max-w-2xl text-lg text-muted-foreground lg:mx-0 mx-auto">
                Partner with experts who understand your business and deliver solutions that matter
              </p>
            </div>
            <div className="mx-auto w-full max-w-[300px] rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-2.5 shadow-[0_24px_80px_-44px_rgba(168,85,247,0.4)] backdrop-blur-xl">
              <div className="overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.04]">
                <Image
                  src="/images/why-choose-us.jpg"
                  alt="Why choose us illustration"
                  width={1462}
                  height={1845}
                  className="h-auto w-full object-contain"
                  priority={false}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-primary/5 hover:shadow-[0_10px_40px_-12px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative mb-4 inline-flex">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-primary/30 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full ring-1 ring-primary/30 transition-all duration-500 group-hover:scale-125 group-hover:ring-primary/0"
                    />
                    <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-gradient-to-br from-primary/20 via-primary/10 to-secondary/10 text-primary shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:from-primary/30 group-hover:to-secondary/20">
                      <Icon className="h-6 w-6 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
                    </span>
                  </div>
                  <h3 className="relative text-xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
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
            image: SERVICES_IMAGE,
            awsServices: ["Amazon EC2", "Amazon VPC", "Elastic Load Balancing", "Amazon Route 53"],
            link: "#",
          }}
          casestudies={[
            {
              logo: "https://api.dicebear.com/7.x/initials/svg?seed=ML",
              company: "Data & Analytics",
              tags: "AI & ML / DATA SOLUTIONS",
              title: "Data-Driven Analytics",
              subtitle: "Transform data into actionable insights.",
              image: SERVICES_IMAGE,
              awsServices: ["Amazon S3", "AWS Glue", "Amazon Athena", "Amazon QuickSight"],
              link: "#",
            },
            {
              logo: "https://api.dicebear.com/7.x/initials/svg?seed=SQ",
              company: "Security & Compliance",
              tags: "SECURITY / COMPLIANCE",
              title: "Enterprise Security",
              subtitle: "Protect your data with advanced frameworks.",
              image: SERVICES_IMAGE,
              awsServices: ["AWS IAM", "AWS KMS", "AWS Security Hub", "Amazon GuardDuty"],
              link: "#",
            },
          ]}
        />
      </section>

      <IndustriesOrbit />

      {/* Features Section */}
      <section id="solutions" className="py-20 bg-gradient-to-b from-black/0 via-background to-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4">
              Key Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What makes our solutions stand out
            </p>
          </div>

          <div className="mt-12 sm:mt-16">
            <Bucket />
          </div>
        </div>
      </section>

      {/* Text Showcase Section */}
      <DigitalSerenity
        title="Transform Your Business"
        description="Leverage cutting-edge cloud technology to unlock new possibilities, accelerate growth, and drive innovation across your organization."
      />

      <DeliveryRhythm />

      {/* FAQ Section */}
      <section id="contact">
        <FAQSection />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
