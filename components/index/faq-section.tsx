'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface FAQSectionProps {
  items?: FAQItem[];
}

const defaultFAQs: FAQItem[] = [
  {
    id: 1,
    question: "What AWS services does Data Dynamo specialize in?",
    answer: "Data Dynamo specializes in AWS cloud infrastructure, machine learning solutions, data analytics, security compliance, and enterprise applications. We provide end-to-end cloud solutions for businesses of all sizes."
  },
  {
    id: 2,
    question: "How can we ensure data security and compliance?",
    answer: "We implement industry-leading security practices including encryption, IAM policies, VPC isolation, and regular compliance audits. Our solutions meet HIPAA, GDPR, SOC 2, and other compliance standards."
  },
  {
    id: 3,
    question: "What is the typical implementation timeline?",
    answer: "Implementation timelines vary based on project complexity. Most projects take 4-16 weeks. We provide detailed project plans and maintain regular communication throughout the process."
  },
  {
    id: 4,
    question: "Do you provide ongoing support and maintenance?",
    answer: "Yes, we offer comprehensive support packages including 24/7 monitoring, incident response, performance optimization, and regular system updates to ensure your infrastructure runs smoothly."
  },
  {
    id: 5,
    question: "How do you help optimize cloud costs?",
    answer: "We conduct cost analysis, implement auto-scaling, right-size resources, and leverage reserved instances. Our optimization strategies typically reduce costs by 30-40%."
  },
];

export const FAQSection = ({ items = defaultFAQs }: FAQSectionProps) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our AWS solutions
          </p>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors duration-300"
            >
              <button
                onClick={() =>
                  setExpandedId(expandedId === item.id ? null : item.id)
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary/5 transition-colors duration-200"
              >
                <span className="text-left text-lg font-semibold text-foreground">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-primary transition-transform duration-300 flex-shrink-0 ml-4 ${
                    expandedId === item.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedId === item.id && (
                <div className="px-6 pb-4 text-muted-foreground border-t border-border">
                  <p className="text-base leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
