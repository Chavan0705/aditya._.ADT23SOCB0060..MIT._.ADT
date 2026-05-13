'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { TextAreaField } from './form-fields';

interface ResumeProfileProps {
  value: string;
  onChange: (value: string) => void;
}

export function ResumeProfile({ value, onChange }: ResumeProfileProps) {
  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Professional Summary</h3>
      <TextAreaField
        label="Professional Profile / Summary"
        placeholder="Write a professional summary about yourself (2-3 sentences)"
        value={value}
        onChange={onChange}
        rows={5}
      />
      <p className="mt-2 text-xs text-muted-foreground">
        This summary appears at the top of your portfolio and should highlight your key skills and professional goals.
      </p>
    </Card>
  );
}
