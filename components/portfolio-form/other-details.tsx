'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { TextAreaField } from './form-fields';

interface OtherDetailsProps {
  value: string;
  onChange: (value: string) => void;
}

export function OtherDetails({ value, onChange }: OtherDetailsProps) {
  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Other Details</h3>
      <TextAreaField
        label="Additional Information"
        placeholder="Add any other relevant information about yourself that doesn't fit in the other sections..."
        value={value}
        onChange={onChange}
        rows={5}
      />
      <p className="mt-2 text-xs text-muted-foreground">
        This section is optional and can be used for skills, languages, hobbies, or any other information you'd like to include.
      </p>
    </Card>
  );
}
