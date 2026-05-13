'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Share2, Copy } from 'lucide-react';
import { Portfolio } from '@/lib/portfolio-schema';
import { getPortfolioById } from '@/lib/storage';
import { PortfolioHeader } from '@/components/portfolio-display/portfolio-header';
import { PortfolioSection, SectionItem } from '@/components/portfolio-display/portfolio-section';

interface PublicPortfolioPageProps {
  params: {
    portfolioId: string;
  };
}

export default function PublicPortfolioPage({
  params,
}: PublicPortfolioPageProps) {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loaded = getPortfolioById(params.portfolioId);
    if (loaded) {
      setPortfolio(loaded);
    } else {
      setNotFound(true);
    }
    setIsLoading(false);
  }, [params.portfolioId]);

  const handleCopyLink = () => {
    const publicUrl = `${window.location.origin}/preview/${params.portfolioId}`;
    navigator.clipboard.writeText(publicUrl);
    alert('Portfolio link copied to clipboard!');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-6">
          <p className="text-muted-foreground">Loading portfolio...</p>
        </Card>
      </div>
    );
  }

  if (notFound || !portfolio) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold">Portfolio Not Found</h1>
          <p className="mt-2 text-muted-foreground">
            This portfolio doesn&apos;t exist or has been deleted.
          </p>
          <Button className="mt-4" asChild>
            <a href="/">Back to Home</a>
          </Button>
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
            <h1 className="text-lg font-semibold">
              {portfolio.basicDetails.firstName} {portfolio.basicDetails.lastName}
            </h1>
            <Button size="sm" onClick={handleCopyLink}>
              <Share2 className="mr-2 h-4 w-4" />
              Copy Link
            </Button>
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
