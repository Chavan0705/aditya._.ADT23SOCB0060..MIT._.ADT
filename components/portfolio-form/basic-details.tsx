'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { TextField, DateField, SelectField } from './form-fields';
import { BasicDetails } from '@/lib/portfolio-schema';

interface BasicDetailsProps {
  data: BasicDetails;
  onChange: (data: BasicDetails) => void;
}

export function BasicDetailsSection({ data, onChange }: BasicDetailsProps) {
  const handleChange = (field: keyof BasicDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Basic Details</h3>
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField
            label="First Name"
            placeholder="John"
            value={data.firstName}
            onChange={(v) => handleChange('firstName', v)}
            required
          />
          <TextField
            label="Last Name"
            placeholder="Doe"
            value={data.lastName}
            onChange={(v) => handleChange('lastName', v)}
            required
          />
        </div>

        <DateField
          label="Date of Birth"
          value={data.dateOfBirth}
          onChange={(v) => handleChange('dateOfBirth', v)}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <SelectField
            label="Gender"
            value={data.gender}
            onChange={(v) => handleChange('gender', v)}
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
              { value: 'other', label: 'Other' },
              { value: 'prefer_not_to_say', label: 'Prefer not to say' },
            ]}
          />
          <SelectField
            label="Marital Status"
            value={data.maritalStatus}
            onChange={(v) => handleChange('maritalStatus', v)}
            options={[
              { value: 'single', label: 'Single' },
              { value: 'married', label: 'Married' },
              { value: 'divorced', label: 'Divorced' },
              { value: 'widowed', label: 'Widowed' },
            ]}
          />
        </div>

        <TextField
          label="Nationality"
          placeholder="Indian"
          value={data.nationality}
          onChange={(v) => handleChange('nationality', v)}
        />
      </div>
    </Card>
  );
}
