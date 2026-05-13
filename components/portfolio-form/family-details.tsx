'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { TextField } from './form-fields';
import { FamilyDetails } from '@/lib/portfolio-schema';

interface FamilyDetailsProps {
  data: FamilyDetails;
  onChange: (data: FamilyDetails) => void;
}

export function FamilyDetailsSection({ data, onChange }: FamilyDetailsProps) {
  const handleChange = (field: keyof FamilyDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Family Details</h3>
      <div className="space-y-4">
        <TextField
          label="Father's Name"
          placeholder="Enter father's name"
          value={data.fatherName}
          onChange={(v) => handleChange('fatherName', v)}
        />

        <TextField
          label="Mother's Name"
          placeholder="Enter mother's name"
          value={data.motherName}
          onChange={(v) => handleChange('motherName', v)}
        />

        <TextField
          label="Siblings Information"
          placeholder="Enter number of siblings and their details"
          value={data.siblings}
          onChange={(v) => handleChange('siblings', v)}
        />

        <div className="space-y-3 rounded-lg bg-muted p-4">
          <h4 className="font-medium">Emergency Contact</h4>
          <TextField
            label="Emergency Contact Name"
            placeholder="Full name"
            value={data.emergencyContact}
            onChange={(v) => handleChange('emergencyContact', v)}
          />
          <TextField
            label="Emergency Contact Phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={data.emergencyPhone}
            onChange={(v) => handleChange('emergencyPhone', v)}
          />
        </div>
      </div>
    </Card>
  );
}
