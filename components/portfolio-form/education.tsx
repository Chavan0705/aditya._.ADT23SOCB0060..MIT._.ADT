'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField, DateField, TextAreaField } from './form-fields';
import { EducationEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface EducationProps {
  entries: EducationEntry[];
  onChange: (entries: EducationEntry[]) => void;
}

export function Education({ entries, onChange }: EducationProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        school: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: '',
        description: '',
      },
    ]);
  };

  const handleUpdateEntry = (id: string, field: keyof EducationEntry, value: string) => {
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
        <h3 className="text-lg font-semibold">Education</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Education
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Education #{index + 1}</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveEntry(entry.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <TextField
              label="School / University"
              placeholder="Harvard University"
              value={entry.school}
              onChange={(v) => handleUpdateEntry(entry.id, 'school', v)}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                label="Degree"
                placeholder="Bachelor of Science"
                value={entry.degree}
                onChange={(v) => handleUpdateEntry(entry.id, 'degree', v)}
              />
              <TextField
                label="Field of Study"
                placeholder="Computer Science"
                value={entry.field}
                onChange={(v) => handleUpdateEntry(entry.id, 'field', v)}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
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
              <TextField
                label="GPA"
                placeholder="3.8"
                value={entry.gpa}
                onChange={(v) => handleUpdateEntry(entry.id, 'gpa', v)}
              />
            </div>

            <TextAreaField
              label="Description"
              placeholder="Add any relevant details about your education..."
              value={entry.description}
              onChange={(v) => handleUpdateEntry(entry.id, 'description', v)}
              rows={3}
            />
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No education added yet. Click &quot;Add Education&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
