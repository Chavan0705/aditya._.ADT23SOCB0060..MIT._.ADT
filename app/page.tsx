'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Share2, Eye, Edit2, Download } from 'lucide-react';
import Link from 'next/link';
import { Portfolio } from '@/lib/portfolio-schema';
import { getPortfolio } from '@/lib/storage';

export default function Home() {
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-6">
          <p className="text-muted-foreground">Loading your portfolio...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <div className="border-b bg-background/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight">Portfolio Builder</h1>
          <p className="mt-2 text-muted-foreground">
            Create and manage your professional portfolio with ease
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-12 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Main Action Card */}
            <Card className="col-span-full border-2 bg-gradient-to-br from-primary/5 to-primary/10 p-8 md:col-span-1">
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold">Edit Your Portfolio</h2>
                  <p className="mt-2 text-muted-foreground">
                    Add your professional details, experience, projects, and more. Your data is saved locally in your browser.
                  </p>
                </div>
                <Button size="lg" asChild>
                  <Link href="/edit">
                    <Edit2 className="mr-2 h-5 w-5" />
                    Go to Editor
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Preview Card */}
            <Card className="border-2 bg-gradient-to-br from-secondary/5 to-secondary/10 p-8">
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold">View Your Portfolio</h2>
                  <p className="mt-2 text-muted-foreground">
                    See how your portfolio looks to others with a beautiful, professional layout.
                  </p>
                </div>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/preview">
                    <Eye className="mr-2 h-5 w-5" />
                    View Preview
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h3 className="mb-4 text-lg font-semibold">Quick Actions</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-4">
              <Button
                variant="ghost"
                className="w-full justify-between"
                onClick={handleCopyLink}
              >
                <span className="flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Share Portfolio
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">
                Copy your public portfolio link to share with others
              </p>
            </Card>

            <Card className="p-4">
              <Button
                variant="ghost"
                className="w-full justify-between"
                onClick={handleExportJSON}
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export Data
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">
                Download your portfolio data as a JSON backup
              </p>
            </Card>

            <Card className="p-4">
              <Button
                variant="ghost"
                className="w-full justify-between"
                asChild
              >
                <Link href="/edit">
                  <span className="flex items-center gap-2">
                    <Edit2 className="h-4 w-4" />
                    Edit Details
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">
                Update your portfolio information
              </p>
            </Card>
          </div>
        </div>

        {/* Portfolio Summary */}
        {portfolio && (
          <div className="mb-12">
            <h3 className="mb-4 text-lg font-semibold">Portfolio Summary</h3>
            <Card className="p-6">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Name
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    {portfolio.basicDetails.firstName}{' '}
                    {portfolio.basicDetails.lastName ||
                      'Your Name'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Email
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    {portfolio.contactDetails.email ||
                      'your@email.com'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Location
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    {portfolio.contactDetails.city}{' '}
                    {portfolio.contactDetails.country ||
                      'Your Location'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Education Entries
                  </p>
                  <p className="mt-1 text-2xl font-bold text-primary">
                    {portfolio.education.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Experience Entries
                  </p>
                  <p className="mt-1 text-2xl font-bold text-primary">
                    {portfolio.professionalExperience.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Projects
                  </p>
                  <p className="mt-1 text-2xl font-bold text-primary">
                    {portfolio.projects.length}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Info Section */}
        <Card className="border-l-4 border-primary bg-primary/5 p-6">
          <h3 className="mb-3 font-semibold">How It Works</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <span className="font-bold text-primary">1.</span>
              <span>
                Click &quot;Go to Editor&quot; and fill in your professional details across 15
                sections
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">2.</span>
              <span>
                Your data is automatically saved to your browser. No account needed!
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">3.</span>
              <span>
                Click &quot;Share Portfolio&quot; to copy your public portfolio link and share it
                with anyone
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">4.</span>
              <span>
                Use &quot;View Preview&quot; to see how your portfolio looks before sharing
              </span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
