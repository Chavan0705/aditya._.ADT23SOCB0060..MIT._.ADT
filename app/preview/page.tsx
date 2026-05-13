'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Share2, Download, Edit2, ArrowLeft } from 'lucide-react';
import { Portfolio } from '@/lib/portfolio-schema';
import { getPortfolio } from '@/lib/storage';
import { PortfolioHeader } from '@/components/portfolio-display/portfolio-header';
import { PortfolioSection, SectionItem } from '@/components/portfolio-display/portfolio-section';
import Link from 'next/link';

export default function PreviewPage() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loaded = getPortfolio();
    setPortfolio(loaded);
    setIsLoading(false);
  }, []);

  const handleCopyLink = () => {
    if (portfolio) {
      const publicUrl = `${window.location.origin}/preview/${portfolio.id}`;
      navigator.clipboard.writeText(publicUrl);
      alert('Portfolio link copied to clipboard!');
    }
  };

  const handleExportJSON = () => {
    if (portfolio) {
      const dataStr = JSON.stringify(portfolio, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `portfolio-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  if (isLoading || !portfolio) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-6">
          <p className="text-muted-foreground">Loading your portfolio...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Bar */}
      <div className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Link>
            </Button>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={handleCopyLink}>
                <Share2 className="mr-2 h-4 w-4" />
                Share Link
              </Button>
              <Button size="sm" variant="outline" onClick={handleExportJSON}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button size="sm" asChild>
                <Link href="/edit">
                  <Edit2 className="mr-2 h-4 w-4" />
                  Edit
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Content */}
      <PortfolioHeader
        basicDetails={portfolio.basicDetails}
        contactDetails={portfolio.contactDetails}
        resumeProfile={portfolio.resumeProfile}
        profilePictureUrl={portfolio.profilePictureUrl}
      />

      {/* Professional Summary */}
      {portfolio.resumeProfile && (
        <PortfolioSection title="Professional Summary">
          <p className="whitespace-pre-wrap text-base leading-relaxed">
            {portfolio.resumeProfile}
          </p>
        </PortfolioSection>
      )}

      {/* Education */}
      {portfolio.education.length > 0 && (
        <PortfolioSection title="Education">
          {portfolio.education.map((edu) => (
            <SectionItem
              key={edu.id}
              title={edu.degree}
              subtitle={`${edu.school}${edu.field ? ` - ${edu.field}` : ''}`}
              date={`${edu.startDate} - ${edu.endDate}`}
              description={edu.description}
              details={[
                ...(edu.gpa ? [{ label: 'GPA', value: edu.gpa }] : []),
              ]}
            />
          ))}
        </PortfolioSection>
      )}

      {/* Professional Experience */}
      {portfolio.professionalExperience.length > 0 && (
        <PortfolioSection title="Professional Experience">
          {portfolio.professionalExperience.map((exp) => (
            <SectionItem
              key={exp.id}
              title={exp.position}
              subtitle={`${exp.companyName}${exp.location ? ` - ${exp.location}` : ''}`}
              date={`${exp.startDate} - ${exp.currentlyWorking ? 'Present' : exp.endDate}`}
              description={exp.description}
              details={[
                ...(exp.employmentType
                  ? [{ label: 'Employment Type', value: exp.employmentType }]
                  : []),
              ]}
            />
          ))}
        </PortfolioSection>
      )}

      {/* Internships */}
      {portfolio.internship.length > 0 && (
        <PortfolioSection title="Internships">
          {portfolio.internship.map((intern) => (
            <SectionItem
              key={intern.id}
              title={intern.position}
              subtitle={`${intern.companyName}${intern.location ? ` - ${intern.location}` : ''}`}
              date={`${intern.startDate} - ${intern.endDate}`}
              description={intern.description}
            />
          ))}
        </PortfolioSection>
      )}

      {/* Projects */}
      {portfolio.projects.length > 0 && (
        <PortfolioSection title="Projects">
          {portfolio.projects.map((proj) => (
            <SectionItem
              key={proj.id}
              title={proj.title}
              date={`${proj.startDate} - ${proj.endDate}`}
              description={proj.description}
              link={proj.link}
              technologies={proj.technologies}
            />
          ))}
        </PortfolioSection>
      )}

      {/* Publications */}
      {portfolio.publications.length > 0 && (
        <PortfolioSection title="Publications & Research">
          {portfolio.publications.map((pub) => (
            <SectionItem
              key={pub.id}
              title={pub.title}
              subtitle={pub.publisher}
              date={pub.publicationDate}
              description={pub.description}
              link={pub.link}
            />
          ))}
        </PortfolioSection>
      )}

      {/* Seminars */}
      {portfolio.seminars.length > 0 && (
        <PortfolioSection title="Seminars & Workshops">
          {portfolio.seminars.map((sem) => (
            <SectionItem
              key={sem.id}
              title={sem.title}
              subtitle={`${sem.organizer}${sem.location ? ` - ${sem.location}` : ''}`}
              date={sem.date}
              link={sem.certificateLink}
              details={[{ label: 'Certificate', value: 'Available' }]}
            />
          ))}
        </PortfolioSection>
      )}

      {/* Certifications */}
      {portfolio.certifications.length > 0 && (
        <PortfolioSection title="Certifications">
          {portfolio.certifications.map((cert) => (
            <SectionItem
              key={cert.id}
              title={cert.title}
              subtitle={cert.issuer}
              date={`Issued: ${cert.issueDate}${cert.expiryDate ? ` - Expires: ${cert.expiryDate}` : ''}`}
              link={cert.certificateLink}
              details={[
                ...(cert.credentialId
                  ? [{ label: 'Credential ID', value: cert.credentialId }]
                  : []),
              ]}
            />
          ))}
        </PortfolioSection>
      )}

      {/* Positions */}
      {portfolio.positionsOfResponsibility.length > 0 && (
        <PortfolioSection title="Positions of Responsibility">
          {portfolio.positionsOfResponsibility.map((pos) => (
            <SectionItem
              key={pos.id}
              title={pos.title}
              subtitle={pos.organization}
              date={`${pos.startDate} - ${pos.endDate}`}
              description={pos.description}
            />
          ))}
        </PortfolioSection>
      )}

      {/* References */}
      {portfolio.references.length > 0 && (
        <PortfolioSection title="References">
          {portfolio.references.map((ref) => (
            <SectionItem
              key={ref.id}
              title={ref.name}
              subtitle={`${ref.relationship}${ref.company ? ` at ${ref.company}` : ''}`}
              description={`${ref.position || ''}`}
              details={[
                ...(ref.email ? [{ label: 'Email', value: ref.email }] : []),
                ...(ref.phone ? [{ label: 'Phone', value: ref.phone }] : []),
              ]}
            />
          ))}
        </PortfolioSection>
      )}

      {/* Other Details */}
      {portfolio.otherDetails && (
        <PortfolioSection title="Additional Information">
          <p className="whitespace-pre-wrap text-base leading-relaxed">
            {portfolio.otherDetails}
          </p>
        </PortfolioSection>
      )}

      {/* Attachments */}
      {portfolio.attachments.length > 0 && (
        <PortfolioSection title="Attachments">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {portfolio.attachments.map((attach) => (
              <Button
                key={attach.id}
                variant="outline"
                className="justify-start"
                asChild
              >
                <a
                  href={attach.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  📄 {attach.fileName}
                </a>
              </Button>
            ))}
          </div>
        </PortfolioSection>
      )}

      {/* Footer */}
      <div className="border-t bg-muted/50 py-8">
        <div className="mx-auto max-w-4xl px-4 text-center text-sm text-muted-foreground sm:px-6 lg:px-8">
          <p>
            Last updated: {new Date(portfolio.lastUpdated).toLocaleDateString()}
          </p>
          <p className="mt-2">
            Created with{' '}
            <a href="/" className="text-primary hover:underline">
              Portfolio Builder
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
