'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField, DateField, TextAreaField } from './form-fields';
import { ExperienceEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface ProfessionalExperienceProps {
  entries: ExperienceEntry[];
  onChange: (entries: ExperienceEntry[]) => void;
}

export function ProfessionalExperience({ entries, onChange }: ProfessionalExperienceProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        companyName: '',
        position: '',
        employmentType: '',
        startDate: '',
        endDate: '',
        currentlyWorking: false,
        description: '',
        location: '',
      },
    ]);
  };

  const handleUpdateEntry = (
    id: string,
    field: keyof ExperienceEntry,
    value: string | boolean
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
        <h3 className="text-lg font-semibold">Professional Experience</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Experience
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Experience #{index + 1}</h4>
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
                placeholder="Tech Corp Inc"
                value={entry.companyName}
                onChange={(v) => handleUpdateEntry(entry.id, 'companyName', v)}
              />
              <TextField
                label="Position / Job Title"
                placeholder="Senior Software Engineer"
                value={entry.position}
                onChange={(v) => handleUpdateEntry(entry.id, 'position', v)}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                label="Employment Type"
                placeholder="Full-time, Part-time, Contract, etc."
                value={entry.employmentType}
                onChange={(v) => handleUpdateEntry(entry.id, 'employmentType', v)}
              />
              <TextField
                label="Location"
                placeholder="New York, USA"
                value={entry.location}
                onChange={(v) => handleUpdateEntry(entry.id, 'location', v)}
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={entry.currentlyWorking}
                    onChange={(e) =>
                      handleUpdateEntry(entry.id, 'currentlyWorking', e.target.checked)
                    }
                    className="rounded"
                  />
                  <span className="text-sm">Currently Working Here</span>
                </label>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <DateField
                label="Start Date"
                value={entry.startDate}
                onChange={(v) => handleUpdateEntry(entry.id, 'startDate', v)}
              />
              {!entry.currentlyWorking && (
                <DateField
                  label="End Date"
                  value={entry.endDate}
                  onChange={(v) => handleUpdateEntry(entry.id, 'endDate', v)}
                />
              )}
            </div>

            <TextAreaField
              label="Description"
              placeholder="Describe your responsibilities and key achievements..."
              value={entry.description}
              onChange={(v) => handleUpdateEntry(entry.id, 'description', v)}
              rows={4}
            />
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No experience added yet. Click &quot;Add Experience&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
