'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, Check, Download, Share2, Eye } from 'lucide-react';
import { Portfolio } from '@/lib/portfolio-schema';
import { getPortfolio, savePortfolio } from '@/lib/storage';
import { ResumeProfile } from '@/components/portfolio-form/resume-profile';
import { BasicDetailsSection } from '@/components/portfolio-form/basic-details';
import { ContactDetailsSection } from '@/components/portfolio-form/contact-details';
import { Education } from '@/components/portfolio-form/education';
import { FamilyDetailsSection } from '@/components/portfolio-form/family-details';
import { ProfessionalExperience } from '@/components/portfolio-form/professional-experience';
import { Internship } from '@/components/portfolio-form/internship';
import { Projects } from '@/components/portfolio-form/projects';
import { Publications } from '@/components/portfolio-form/publications';
import { Seminars } from '@/components/portfolio-form/seminars';
import { Certifications } from '@/components/portfolio-form/certifications';
import { Positions } from '@/components/portfolio-form/positions';
import { References } from '@/components/portfolio-form/references';
import { Attachments } from '@/components/portfolio-form/attachments';
import { OtherDetails } from '@/components/portfolio-form/other-details';
import Link from 'next/link';

const sections = [
  { id: 'profile', label: 'Professional Summary' },
  { id: 'basic', label: 'Basic Details' },
  { id: 'contact', label: 'Contact Details' },
  { id: 'education', label: 'Education' },
  { id: 'family', label: 'Family Details' },
  { id: 'experience', label: 'Professional Experience' },
  { id: 'internship', label: 'Internships' },
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'seminars', label: 'Seminars' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'positions', label: 'Positions' },
  { id: 'references', label: 'References' },
  { id: 'attachments', label: 'Attachments' },
  { id: 'other', label: 'Other Details' },
];

export default function EditPage() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'unsaved' | 'saving'>('saved');

  // Load portfolio on mount
  useEffect(() => {
    const loaded = getPortfolio();
    setPortfolio(loaded);
  }, []);

  // Auto-save on portfolio changes
  useEffect(() => {
    if (portfolio && saveStatus === 'unsaved') {
      const timer = setTimeout(() => {
        savePortfolio(portfolio);
        setSaveStatus('saved');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [portfolio, saveStatus]);

  const handlePortfolioChange = (updatedPortfolio: Partial<Portfolio>) => {
    if (portfolio) {
      setPortfolio({
        ...portfolio,
        ...updatedPortfolio,
        lastUpdated: new Date().toISOString(),
      });
      setSaveStatus('unsaved');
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

  const handleCopyLink = () => {
    if (portfolio) {
      const publicUrl = `${window.location.origin}/preview/${portfolio.id}`;
      navigator.clipboard.writeText(publicUrl);
      alert('Portfolio link copied to clipboard!');
    }
  };

  if (!portfolio) {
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
      {/* Header */}
      <div className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">Portfolio Editor</h1>
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                  saveStatus === 'saved'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
              >
                {saveStatus === 'saved' ? (
                  <>
                    <Check className="h-3 w-3" />
                    Saved
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3 w-3" />
                    Unsaved
                  </>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyLink}
                title="Copy public portfolio link"
              >
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportJSON}
                title="Export portfolio as JSON"
              >
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button size="sm" asChild>
                <Link href={`/preview`}>
                  <Eye className="mr-2 h-4 w-4" />
                  Preview
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row">
            {/* Sidebar Navigation */}
            <div className="w-full lg:w-48">
              <div className="sticky top-20 rounded-lg border bg-card p-4">
                <h2 className="mb-4 text-sm font-semibold">Sections</h2>
                <TabsList className="flex flex-col w-full h-auto gap-2 bg-transparent">
                  {sections.map((section) => (
                    <TabsTrigger
                      key={section.id}
                      value={section.id}
                      className="w-full justify-start text-xs"
                    >
                      {section.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1">
              <div className="space-y-6">
                <TabsContent value="profile">
                  <ResumeProfile
                    value={portfolio.resumeProfile}
                    onChange={(v) =>
                      handlePortfolioChange({ resumeProfile: v })
                    }
                  />
                </TabsContent>

                <TabsContent value="basic">
                  <BasicDetailsSection
                    data={portfolio.basicDetails}
                    onChange={(d) =>
                      handlePortfolioChange({ basicDetails: d })
                    }
                  />
                </TabsContent>

                <TabsContent value="contact">
                  <ContactDetailsSection
                    data={portfolio.contactDetails}
                    onChange={(d) =>
                      handlePortfolioChange({ contactDetails: d })
                    }
                  />
                </TabsContent>

                <TabsContent value="education">
                  <Education
                    entries={portfolio.education}
                    onChange={(e) =>
                      handlePortfolioChange({ education: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="family">
                  <FamilyDetailsSection
                    data={portfolio.familyDetails}
                    onChange={(d) =>
                      handlePortfolioChange({ familyDetails: d })
                    }
                  />
                </TabsContent>

                <TabsContent value="experience">
                  <ProfessionalExperience
                    entries={portfolio.professionalExperience}
                    onChange={(e) =>
                      handlePortfolioChange({ professionalExperience: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="internship">
                  <Internship
                    entries={portfolio.internship}
                    onChange={(e) =>
                      handlePortfolioChange({ internship: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="projects">
                  <Projects
                    entries={portfolio.projects}
                    onChange={(e) =>
                      handlePortfolioChange({ projects: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="publications">
                  <Publications
                    entries={portfolio.publications}
                    onChange={(e) =>
                      handlePortfolioChange({ publications: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="seminars">
                  <Seminars
                    entries={portfolio.seminars}
                    onChange={(e) =>
                      handlePortfolioChange({ seminars: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="certifications">
                  <Certifications
                    entries={portfolio.certifications}
                    onChange={(e) =>
                      handlePortfolioChange({ certifications: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="positions">
                  <Positions
                    entries={portfolio.positionsOfResponsibility}
                    onChange={(e) =>
                      handlePortfolioChange({ positionsOfResponsibility: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="references">
                  <References
                    entries={portfolio.references}
                    onChange={(e) =>
                      handlePortfolioChange({ references: e })
                    }
                  />
                </TabsContent>

                <TabsContent value="attachments">
                  <Attachments
                    files={portfolio.attachments}
                    onChange={(f) =>
                      handlePortfolioChange({ attachments: f })
                    }
                  />
                </TabsContent>

                <TabsContent value="other">
                  <OtherDetails
                    value={portfolio.otherDetails}
                    onChange={(v) =>
                      handlePortfolioChange({ otherDetails: v })
                    }
                  />
                </TabsContent>
              </div>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
