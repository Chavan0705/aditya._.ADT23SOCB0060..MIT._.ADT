'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField, DateField, TextAreaField } from './form-fields';
import { InternshipEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface InternshipProps {
  entries: InternshipEntry[];
  onChange: (entries: InternshipEntry[]) => void;
}

export function Internship({ entries, onChange }: InternshipProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        companyName: '',
        position: '',
        startDate: '',
        endDate: '',
        description: '',
        location: '',
      },
    ]);
  };

  const handleUpdateEntry = (
    id: string,
    field: keyof InternshipEntry,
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
        <h3 className="text-lg font-semibold">Internships</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Internship
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Internship #{index + 1}</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveEntry(entry.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                label="Company Name"
                placeholder="Tech Startup Inc"
                value={entry.companyName}
                onChange={(v) => handleUpdateEntry(entry.id, 'companyName', v)}
              />
              <TextField
                label="Position / Role"
                placeholder="Software Engineering Intern"
                value={entry.position}
                onChange={(v) => handleUpdateEntry(entry.id, 'position', v)}
              />
            </div>

            <TextField
              label="Location"
              placeholder="San Francisco, USA"
              value={entry.location}
              onChange={(v) => handleUpdateEntry(entry.id, 'location', v)}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <DateField
                label="Start Date"
                value={entry.startDate}
                onChange={(v) => handleUpdateEntry(entry.id, 'startDate', v)}
              />
              <DateField
                label="End Date"
                value={entry.endDate}
                onChange={(v) => handleUpdateEntry(entry.id, 'endDate', v)}
              />
            </div>

            <TextAreaField
              label="Description"
              placeholder="Describe your internship responsibilities and achievements..."
              value={entry.description}
              onChange={(v) => handleUpdateEntry(entry.id, 'description', v)}
              rows={4}
            />
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No internships added yet. Click &quot;Add Internship&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
