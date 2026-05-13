'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SectionItemProps {
  title: string;
  subtitle?: string;
  date?: string;
  description?: string;
  link?: string;
  technologies?: string;
  details?: { label: string; value: string }[];
}

export function SectionItem({
  title,
  subtitle,
  date,
  description,
  link,
  technologies,
  details,
}: SectionItemProps) {
  return (
    <div className="border-b pb-6 last:border-b-0">
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold">{title}</h3>
            {subtitle && (
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {date && <p className="text-sm font-medium text-muted-foreground">{date}</p>}
        </div>

        {description && (
          <p className="whitespace-pre-wrap text-sm text-foreground">
            {description}
          </p>
        )}

        {technologies && (
          <div className="flex flex-wrap gap-2 pt-2">
            {technologies.split(',').map((tech, idx) => (
              <span
                key={idx}
                className="rounded-full bg-muted px-3 py-1 text-xs font-medium"
              >
                {tech.trim()}
              </span>
            ))}
          </div>
        )}

        {details && details.length > 0 && (
          <div className="grid gap-2 pt-2 md:grid-cols-2">
            {details.map((detail, idx) => (
              <div key={idx}>
                <p className="text-xs font-medium text-muted-foreground">
                  {detail.label}
                </p>
                <p className="text-sm">{detail.value}</p>
              </div>
            ))}
          </div>
        )}

        {link && (
          <Button
            size="sm"
            variant="outline"
            className="mt-2 w-fit"
            asChild
          >
            <a href={link} target="_blank" rel="noopener noreferrer">
              View
              <ExternalLink className="ml-2 h-3 w-3" />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}

interface PortfolioSectionProps {
  title: string;
  children: React.ReactNode;
}

export function PortfolioSection({ title, children }: PortfolioSectionProps) {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 border-b pb-4 text-2xl font-bold">{title}</h2>
        <div className="space-y-6">{children}</div>
      </div>
    </section>
  );
}
