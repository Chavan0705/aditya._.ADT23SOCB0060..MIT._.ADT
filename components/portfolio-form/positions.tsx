'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField, DateField, TextAreaField } from './form-fields';
import { PositionEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface PositionsProps {
  entries: PositionEntry[];
  onChange: (entries: PositionEntry[]) => void;
}

export function Positions({ entries, onChange }: PositionsProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        title: '',
        organization: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    ]);
  };

  const handleUpdateEntry = (
    id: string,
    field: keyof PositionEntry,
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
        <h3 className="text-lg font-semibold">Positions of Responsibility</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Position
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Position #{index + 1}</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveEntry(entry.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <TextField
              label="Position Title"
              placeholder="Club President, Team Lead, etc."
              value={entry.title}
              onChange={(v) => handleUpdateEntry(entry.id, 'title', v)}
            />

            <TextField
              label="Organization / Club / Committee"
              placeholder="XYZ Club, Student Council, etc."
              value={entry.organization}
              onChange={(v) => handleUpdateEntry(entry.id, 'organization', v)}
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
              placeholder="Describe your responsibilities and achievements in this role..."
              value={entry.description}
              onChange={(v) => handleUpdateEntry(entry.id, 'description', v)}
              rows={3}
            />
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No positions added yet. Click &quot;Add Position&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
