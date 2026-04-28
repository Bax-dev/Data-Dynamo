import { FaAws } from "react-icons/fa";
import React from "react";

interface CasestudyItem {
  logo: string;
  company: string;
  tags: string;
  title: string;
  subtitle: string;
  image: string;
  awsServices?: string[];
  link?: string;
}

interface Casestudy5Props {
  featuredCasestudy: CasestudyItem;
  casestudies: CasestudyItem[];
}

const defaultFeaturedCasestudy: CasestudyItem = {
  logo: "https://api.dicebear.com/7.x/initials/svg?seed=DD",
  company: "AWS Solutions",
  tags: "CLOUD INFRASTRUCTURE / ENTERPRISE",
  title: "Scalable Cloud Architecture",
  subtitle: "Build resilient infrastructure with AWS.",
  image: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&q=80",
  awsServices: ["Amazon EC2", "Amazon VPC", "Elastic Load Balancing"],
  link: "#",
};

const defaultCasestudies: CasestudyItem[] = [
  {
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=ML",
    company: "Machine Learning",
    tags: "AI & ML / DATA SOLUTIONS",
    title: "AI-Powered Analytics",
    subtitle: "Transform data into actionable insights.",
    image: "https://images.unsplash.com/photo-1677442d019cecf8f6a3a0a70f3a1f8f?w=800&q=80",
    awsServices: ["Amazon S3", "AWS Glue", "Amazon QuickSight"],
    link: "#",
  },
  {
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=SQ",
    company: "Security",
    tags: "COMPLIANCE / SECURITY",
    title: "Enterprise Security Framework",
    subtitle: "Protect your data with advanced security.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    awsServices: ["AWS IAM", "AWS KMS", "AWS Security Hub"],
    link: "#",
  },
];

export const Casestudy5 = ({
  featuredCasestudy = defaultFeaturedCasestudy,
  casestudies = defaultCasestudies,
}: Casestudy5Props) => {
  return (
    <section className="py-32">
      <div className="container mx-auto">
        <div className="border border-border">
          <div
            className="group grid gap-4 overflow-hidden px-6 transition-colors duration-500 ease-out hover:bg-muted/40 lg:grid-cols-2 xl:px-28"
          >
            <div className="flex flex-col gap-6 pt-8 md:pt-16 lg:pb-16">
              <div className="flex items-center gap-3 text-2xl font-medium">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FF9900]/30 bg-[#FF9900]/12 text-[#FF9900]">
                  <FaAws className="h-5 w-5" />
                </span>
                {featuredCasestudy.company}
              </div>
              <div>
                <span className="text-xs text-muted-foreground sm:text-sm">
                  {featuredCasestudy.tags}
                </span>
                <h2 className="mt-4 mb-5 text-2xl font-semibold text-balance sm:text-3xl sm:leading-10">
                  {featuredCasestudy.title}
                  <span className="font-medium text-primary/50 transition-colors duration-500 ease-out group-hover:text-primary/70">
                    {" "}
                    {featuredCasestudy.subtitle}
                  </span>
                </h2>
                {featuredCasestudy.awsServices?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {featuredCasestudy.awsServices.map((service) => (
                      <span
                        key={service}
                        className="rounded-full border border-[#FF9900]/20 bg-[#FF9900]/8 px-3 py-1 text-xs font-medium text-[#FFB74D]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
            <div className="relative isolate py-16">
              <div className="relative isolate h-full border border-border bg-background p-2">
                <div className="h-full overflow-hidden">
                  <img
                    src={featuredCasestudy.image}
                    alt="placeholder"
                    className="aspect-[14/9] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex border-t border-border">
            <div className="hidden w-28 shrink-0 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] [background-size:10px_10px] opacity-15 xl:block"></div>
            <div className="grid lg:grid-cols-2">
              {casestudies.map((item, idx) => (
                <div
                  key={item.company}
                  className={`group flex flex-col justify-between gap-12 border-border bg-background px-6 py-8 transition-colors duration-500 ease-out hover:bg-muted/40 md:py-16 lg:pb-16 xl:gap-16 ${
                    idx === 0
                      ? "xl:border-l xl:pl-8"
                      : "border-t lg:border-t-0 lg:border-l xl:border-r xl:pl-8"
                  }`}
                >
                  <div className="flex items-center gap-3 text-2xl font-medium">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#FF9900]/30 bg-[#FF9900]/12 text-[#FF9900]">
                      <FaAws className="h-4 w-4" />
                    </span>
                    {item.company}
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground sm:text-sm">
                      {item.tags}
                    </span>
                    <h2 className="mt-4 mb-5 text-2xl font-semibold text-balance sm:text-3xl sm:leading-10">
                      {item.title}
                      <span className="font-medium text-primary/50 transition-colors duration-500 ease-out group-hover:text-primary/70">
                        {" "}
                        {item.subtitle}
                      </span>
                    </h2>
                    {item.awsServices?.length ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.awsServices.map((service) => (
                          <span
                            key={service}
                            className="rounded-full border border-[#FF9900]/20 bg-[#FF9900]/8 px-3 py-1 text-xs font-medium text-[#FFB74D]"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden w-28 shrink-0 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] [background-size:10px_10px] opacity-15 xl:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
