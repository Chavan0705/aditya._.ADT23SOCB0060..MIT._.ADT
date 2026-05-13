'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';
import { ContactDetails, BasicDetails } from '@/lib/portfolio-schema';

interface PortfolioHeaderProps {
  basicDetails: BasicDetails;
  contactDetails: ContactDetails;
  resumeProfile: string;
  profilePictureUrl: string;
  showActions?: boolean;
  onShare?: () => void;
}

export function PortfolioHeader({
  basicDetails,
  contactDetails,
  resumeProfile,
  profilePictureUrl,
  showActions,
  onShare,
}: PortfolioHeaderProps) {
  return (
    <div className="border-b bg-gradient-to-br from-primary/5 via-background to-background py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
          {/* Profile Picture */}
          <div className="shrink-0">
            <img
              src={profilePictureUrl || '/placeholder-user.jpg'}
              alt={`${basicDetails.firstName} ${basicDetails.lastName}`}
              className="h-24 w-24 rounded-full border-4 border-primary object-cover"
            />
          </div>

          {/* Header Content */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold">
              {basicDetails.firstName} {basicDetails.lastName}
            </h1>

            {resumeProfile && (
              <p className="mt-2 text-lg text-muted-foreground">{resumeProfile}</p>
            )}

            {/* Contact Info */}
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              {contactDetails.email && (
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  {contactDetails.email}
                </a>
              )}
              {contactDetails.phone && (
                <a
                  href={`tel:${contactDetails.phone}`}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
                >
                  <Phone className="h-4 w-4" />
                  {contactDetails.phone}
                </a>
              )}
              {(contactDetails.city || contactDetails.country) && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {contactDetails.city} {contactDetails.country}
                </div>
              )}
            </div>

            {/* Social Links */}
            {(contactDetails.linkedin ||
              contactDetails.github ||
              contactDetails.portfolio) && (
              <div className="mt-4 flex gap-2">
                {contactDetails.linkedin && (
                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                  >
                    <a
                      href={contactDetails.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </Button>
                )}
                {contactDetails.github && (
                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                  >
                    <a
                      href={contactDetails.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                )}
                {contactDetails.portfolio && (
                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                  >
                    <a
                      href={contactDetails.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Globe className="h-4 w-4" />
                      Website
                    </a>
                  </Button>
                )}
              </div>
            )}

            {showActions && onShare && (
              <div className="mt-4">
                <Button size="sm" onClick={onShare}>
                  Share Portfolio
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
