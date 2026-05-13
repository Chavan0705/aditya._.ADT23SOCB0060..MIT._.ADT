'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField, DateField, LinkInput } from './form-fields';
import { SeminarEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface SeminarsProps {
  entries: SeminarEntry[];
  onChange: (entries: SeminarEntry[]) => void;
}

export function Seminars({ entries, onChange }: SeminarsProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        title: '',
        organizer: '',
        location: '',
        date: '',
        certificateLink: '',
      },
    ]);
  };

  const handleUpdateEntry = (
    id: string,
    field: keyof SeminarEntry,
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
        <h3 className="text-lg font-semibold">Seminars / Trainings / Workshops</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Seminar
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Seminar #{index + 1}</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveEntry(entry.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <TextField
              label="Title"
              placeholder="Advanced Web Development"
              value={entry.title}
              onChange={(v) => handleUpdateEntry(entry.id, 'title', v)}
            />

            <TextField
              label="Organizer / Institution"
              placeholder="Udacity, Coursera, etc."
              value={entry.organizer}
              onChange={(v) => handleUpdateEntry(entry.id, 'organizer', v)}
            />

            <TextField
              label="Location"
              placeholder="Online / City, Country"
              value={entry.location}
              onChange={(v) => handleUpdateEntry(entry.id, 'location', v)}
            />

            <DateField
              label="Date"
              value={entry.date}
              onChange={(v) => handleUpdateEntry(entry.id, 'date', v)}
            />

            <LinkInput
              label="Certificate Link"
              placeholder="https://example.com/certificate"
              value={entry.certificateLink}
              onChange={(v) => handleUpdateEntry(entry.id, 'certificateLink', v)}
            />
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No seminars added yet. Click &quot;Add Seminar&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
