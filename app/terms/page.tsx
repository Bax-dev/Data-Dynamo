import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/index/footer';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'The terms governing your use of the Data Dynamo website and AWS-related professional services.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms & Conditions | Data Dynamo',
    description:
      'The terms governing your use of the Data Dynamo website and AWS-related professional services.',
    url: '/terms',
    type: 'article',
  },
};

const LAST_UPDATED = 'April 28, 2026';

const sections = [
  {
    id: 'acceptance',
    heading: '1. Acceptance of Terms',
    body: [
      'By accessing or using the Data Dynamo website, products, or professional services (collectively, the “Services”), you agree to be bound by these Terms & Conditions. If you do not agree, you must not use the Services.',
      'If you are entering into these terms on behalf of a company or other legal entity, you represent that you have the authority to bind that entity.',
    ],
  },
  {
    id: 'services',
    heading: '2. Description of Services',
    body: [
      'Data Dynamo provides AWS cloud architecture, migration, data analytics, machine learning, security, and managed services. Specific scope, deliverables, fees, and timelines for paid engagements are set out in a separate Statement of Work (SOW) or Master Services Agreement (MSA), which prevails over these terms in the event of conflict.',
    ],
  },
  {
    id: 'eligibility',
    heading: '3. Eligibility & Accounts',
    body: [
      'You must be at least 18 years old and able to form a legally binding contract to use the Services. You are responsible for the accuracy of the information you provide and for safeguarding any credentials issued to you.',
    ],
  },
  {
    id: 'acceptable-use',
    heading: '4. Acceptable Use',
    body: [
      'You agree not to (a) use the Services in violation of any law or third-party right, (b) reverse engineer, decompile, or attempt to extract source code, (c) probe, scan, or test the vulnerability of any system without authorization, (d) interfere with or disrupt the integrity or performance of the Services, or (e) use the Services to transmit malware, spam, or unlawful content.',
    ],
  },
  {
    id: 'intellectual-property',
    heading: '5. Intellectual Property',
    body: [
      'All content, software, designs, and materials on this website are owned by Data Dynamo or its licensors and are protected by intellectual property laws. Unless expressly granted in a written agreement, no rights are transferred to you.',
      'For paid engagements, ownership and license terms for deliverables are governed by the applicable SOW or MSA.',
    ],
  },
  {
    id: 'third-party',
    heading: '6. Third-Party Services',
    body: [
      'The Services may incorporate or interoperate with third-party platforms (including Amazon Web Services). Use of those platforms is subject to their respective terms, and we are not responsible for their availability, functionality, or content.',
    ],
  },
  {
    id: 'fees',
    heading: '7. Fees & Payment',
    body: [
      'Fees for paid engagements are set out in the applicable SOW. Unless stated otherwise, invoices are due within 30 days of receipt. Late payments may accrue interest at the lesser of 1.5% per month or the maximum rate permitted by law.',
    ],
  },
  {
    id: 'confidentiality',
    heading: '8. Confidentiality',
    body: [
      'Each party agrees to protect the other party’s confidential information using at least the same degree of care it uses for its own, and not less than a reasonable standard. Confidential information will be used only for purposes of performing under these terms or the relevant SOW.',
    ],
  },
  {
    id: 'warranty',
    heading: '9. Warranty Disclaimer',
    body: [
      'The Services are provided “as is” and “as available” without warranties of any kind, whether express, implied, or statutory, including warranties of merchantability, fitness for a particular purpose, and non-infringement, except as expressly set out in a signed written agreement.',
    ],
  },
  {
    id: 'liability',
    heading: '10. Limitation of Liability',
    body: [
      'To the maximum extent permitted by law, Data Dynamo will not be liable for any indirect, incidental, consequential, special, or punitive damages, or for lost profits, revenue, or data, arising out of or in connection with the Services.',
      'Our aggregate liability under these terms will not exceed the fees paid by you to Data Dynamo in the twelve (12) months preceding the event giving rise to the claim. Where no fees have been paid, our aggregate liability will not exceed USD 100.',
    ],
  },
  {
    id: 'indemnification',
    heading: '11. Indemnification',
    body: [
      'You agree to defend, indemnify, and hold harmless Data Dynamo and its officers, employees, and agents from any third-party claims arising out of your breach of these terms or your unlawful use of the Services.',
    ],
  },
  {
    id: 'termination',
    heading: '12. Termination',
    body: [
      'We may suspend or terminate your access to the Services at any time, with or without notice, for conduct that we believe violates these terms or is harmful to other users, us, or third parties. Sections that by their nature should survive termination will survive.',
    ],
  },
  {
    id: 'governing-law',
    heading: '13. Governing Law',
    body: [
      'These terms are governed by the laws of the Federal Republic of Nigeria, without regard to its conflict-of-laws principles. The courts located in Lagos will have exclusive jurisdiction over any dispute, except that either party may seek injunctive relief in any court of competent jurisdiction.',
    ],
  },
  {
    id: 'changes',
    heading: '14. Changes to These Terms',
    body: [
      'We may revise these terms from time to time. The “Last updated” date above reflects the most recent revision. Continued use of the Services after changes take effect constitutes acceptance of the revised terms.',
    ],
  },
  {
    id: 'contact',
    heading: '15. Contact',
    body: [
      'Questions about these terms? Email legal@datadynamo.org or write to Data Dynamo, Lekki, Lagos, Nigeria.',
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <main className="container mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <header className="mb-12">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">Legal</p>
          <h1 className="mt-2 text-4xl font-bold text-foreground sm:text-5xl">Terms &amp; Conditions</h1>
          <p className="mt-4 text-muted-foreground">Last updated: {LAST_UPDATED}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            These Terms &amp; Conditions govern your access to and use of the Data Dynamo website, products, and AWS-related
            professional services. Please read them carefully.
          </p>
        </header>

        <nav aria-label="Terms sections" className="mb-12 rounded-xl border border-border bg-card/40 p-6">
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
          <Link href="/privacy" className="font-medium text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </div>
      </main>
      <Footer />
    </>
  );
}
