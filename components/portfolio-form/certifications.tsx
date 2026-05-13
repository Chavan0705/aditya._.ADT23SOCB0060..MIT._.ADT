'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField, DateField, LinkInput } from './form-fields';
import { CertificationEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface CertificationsProps {
  entries: CertificationEntry[];
  onChange: (entries: CertificationEntry[]) => void;
}

export function Certifications({ entries, onChange }: CertificationsProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        title: '',
        issuer: '',
        issueDate: '',
        expiryDate: '',
        certificateLink: '',
        credentialId: '',
      },
    ]);
  };

  const handleUpdateEntry = (
    id: string,
    field: keyof CertificationEntry,
    value: string
  ) => {
    onChange(
      entries.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry
      )
    );
  };

  const handleRemoveEntry = (id: string) => {
    onChange(entries.filter((entry) => entry.id !== id));
  };

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Certifications / Assessments</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Certification
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Certification #{index + 1}</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveEntry(entry.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <TextField
              label="Certification Title"
              placeholder="AWS Solutions Architect"
              value={entry.title}
              onChange={(v) => handleUpdateEntry(entry.id, 'title', v)}
            />

            <TextField
              label="Issuer"
              placeholder="Amazon, Google, Microsoft, etc."
              value={entry.issuer}
              onChange={(v) => handleUpdateEntry(entry.id, 'issuer', v)}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <DateField
                label="Issue Date"
                value={entry.issueDate}
                onChange={(v) => handleUpdateEntry(entry.id, 'issueDate', v)}
              />
              <DateField
                label="Expiry Date"
                value={entry.expiryDate}
                onChange={(v) => handleUpdateEntry(entry.id, 'expiryDate', v)}
              />
            </div>

            <TextField
              label="Credential ID"
              placeholder="Optional: Credential or License number"
              value={entry.credentialId}
              onChange={(v) => handleUpdateEntry(entry.id, 'credentialId', v)}
            />

            <LinkInput
              label="Certificate URL"
              placeholder="https://example.com/certificate"
              value={entry.certificateLink}
              onChange={(v) => handleUpdateEntry(entry.id, 'certificateLink', v)}
            />
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No certifications added yet. Click &quot;Add Certification&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
