import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/index/footer';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Data Dynamo collects, uses, stores, and protects personal information across our cloud services and website.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy | Data Dynamo',
    description:
      'How Data Dynamo collects, uses, stores, and protects personal information across our cloud services and website.',
    url: '/privacy',
    type: 'article',
  },
};

const LAST_UPDATED = 'April 28, 2026';

const sections = [
  {
    id: 'information-we-collect',
    heading: '1. Information We Collect',
    body: [
      'We collect information you provide directly, such as when you contact us, request a proposal, or subscribe to updates. This may include your name, business email, company name, role, and the content of your inquiry.',
      'We also collect technical information automatically when you visit our website — including IP address, browser type, device identifiers, pages viewed, and referring URL — through cookies, server logs, and similar technologies.',
      'When you engage us for cloud services, we may process customer data on AWS infrastructure on your behalf as described in the relevant Master Services Agreement and Data Processing Addendum.',
    ],
  },
  {
    id: 'how-we-use',
    heading: '2. How We Use Information',
    body: [
      'To respond to inquiries, deliver and improve our services, send service-related communications, and meet legal and contractual obligations.',
      'To analyze website usage, measure marketing effectiveness, and improve user experience.',
      'To detect, investigate, and prevent fraudulent, unauthorized, or illegal activity, and to safeguard our systems and clients.',
    ],
  },
  {
    id: 'legal-basis',
    heading: '3. Legal Basis for Processing',
    body: [
      'Where the GDPR applies, we rely on (a) your consent, (b) the necessity of processing for a contract you have entered into, (c) compliance with legal obligations, or (d) our legitimate interests in operating and growing our business — balanced against your rights and freedoms.',
    ],
  },
  {
    id: 'sharing',
    heading: '4. Sharing & Disclosure',
    body: [
      'We do not sell personal information. We may share data with vetted subprocessors (cloud hosting, analytics, communications) under written agreements that require appropriate confidentiality and security controls.',
      'We may disclose information when required by law, court order, or to enforce our agreements and protect the rights, property, or safety of Data Dynamo, our clients, or others.',
    ],
  },
  {
    id: 'retention',
    heading: '5. Data Retention',
    body: [
      'We retain personal information only for as long as necessary to fulfill the purposes for which it was collected, including legal, accounting, and reporting requirements. Engagement records may be retained for the duration of the contract plus a reasonable archival period.',
    ],
  },
  {
    id: 'security',
    heading: '6. Security',
    body: [
      'We implement administrative, technical, and physical safeguards aligned with SOC 2, ISO 27001, and AWS Well-Architected security best practices — including encryption in transit and at rest, least-privilege IAM, network isolation, and continuous monitoring.',
      'No method of transmission or storage is 100% secure. We will notify affected parties and regulators of any qualifying personal data breach without undue delay as required by applicable law.',
    ],
  },
  {
    id: 'rights',
    heading: '7. Your Rights',
    body: [
      'Subject to applicable law, you may request access to, correction or deletion of, and a copy of your personal information. You may also object to or restrict certain processing, withdraw consent, and lodge a complaint with a supervisory authority.',
      'To exercise these rights, contact us at privacy@datadynamo.org. We will verify your identity before responding.',
    ],
  },
  {
    id: 'international',
    heading: '8. International Transfers',
    body: [
      'Where we transfer personal information across borders, we use appropriate safeguards such as Standard Contractual Clauses and rely on AWS regions with relevant certifications.',
    ],
  },
  {
    id: 'children',
    heading: '9. Children',
    body: [
      'Our services are not directed to children under 16, and we do not knowingly collect personal information from them. If you believe a child has provided us information, please contact us so we can delete it.',
    ],
  },
  {
    id: 'changes',
    heading: '10. Changes to This Policy',
    body: [
      'We may update this Privacy Policy from time to time. The "Last updated" date above reflects the most recent revision. Material changes will be communicated through our website or via direct notice where appropriate.',
    ],
  },
  {
    id: 'contact',
    heading: '11. Contact Us',
    body: [
      'Questions about this policy or our data practices? Email privacy@datadynamo.org or write to Data Dynamo, Lekki, Lagos, Nigeria.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <main className="container mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <header className="mb-12">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">Legal</p>
          <h1 className="mt-2 text-4xl font-bold text-foreground sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-muted-foreground">Last updated: {LAST_UPDATED}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            This Privacy Policy explains how Data Dynamo (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, uses, and
            protects personal information when you use our website, products, and AWS-related professional services.
          </p>
        </header>

        <nav aria-label="Privacy policy sections" className="mb-12 rounded-xl border border-border bg-card/40 p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Contents</h2>
          <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm text-foreground transition-colors hover:text-primary"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="space-y-12">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="mb-4 text-2xl font-semibold text-foreground">{section.heading}</h2>
              <div className="space-y-4 leading-relaxed text-muted-foreground">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </article>

        <div className="mt-16 border-t border-border pt-8 text-sm text-muted-foreground">
          See also our{' '}
          <Link href="/terms" className="font-medium text-primary hover:underline">
            Terms &amp; Conditions
          </Link>
          .
        </div>
      </main>
      <Footer />
    </>
  );
}
