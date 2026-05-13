'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { TextField, LinkInput } from './form-fields';
import { ContactDetails } from '@/lib/portfolio-schema';

interface ContactDetailsProps {
  data: ContactDetails;
  onChange: (data: ContactDetails) => void;
}

export function ContactDetailsSection({ data, onChange }: ContactDetailsProps) {
  const handleChange = (field: keyof ContactDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Contact Details</h3>
      <div className="space-y-4">
        <TextField
          label="Email"
          type="email"
          placeholder="john@example.com"
          value={data.email}
          onChange={(v) => handleChange('email', v)}
          required
        />
        <TextField
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={data.phone}
          onChange={(v) => handleChange('phone', v)}
        />

        <div className="space-y-3 rounded-lg bg-muted p-4">
          <h4 className="font-medium">Social & Web Links</h4>
          <LinkInput
            label="LinkedIn URL"
            placeholder="https://linkedin.com/in/username"
            value={data.linkedin}
            onChange={(v) => handleChange('linkedin', v)}
          />
          <LinkInput
            label="GitHub URL"
            placeholder="https://github.com/username"
            value={data.github}
            onChange={(v) => handleChange('github', v)}
          />
          <LinkInput
            label="Personal Portfolio Website"
            placeholder="https://yourportfolio.com"
            value={data.portfolio}
            onChange={(v) => handleChange('portfolio', v)}
          />
        </div>

        <div className="space-y-3 rounded-lg bg-muted p-4">
          <h4 className="font-medium">Location</h4>
          <div className="grid gap-4 md:grid-cols-2">
            <TextField
              label="City"
              placeholder="New York"
              value={data.city}
              onChange={(v) => handleChange('city', v)}
            />
            <TextField
              label="State / Province"
              placeholder="NY"
              value={data.state}
              onChange={(v) => handleChange('state', v)}
            />
          </div>
          <TextField
            label="Country"
            placeholder="United States"
            value={data.country}
            onChange={(v) => handleChange('country', v)}
          />
        </div>
      </div>
    </Card>
  );
}
