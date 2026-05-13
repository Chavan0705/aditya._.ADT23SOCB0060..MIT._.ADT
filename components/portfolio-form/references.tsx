'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField } from './form-fields';
import { ReferenceEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface ReferencesProps {
  entries: ReferenceEntry[];
  onChange: (entries: ReferenceEntry[]) => void;
}

export function References({ entries, onChange }: ReferencesProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        name: '',
        position: '',
        company: '',
        email: '',
        phone: '',
        relationship: '',
      },
    ]);
  };

  const handleUpdateEntry = (
    id: string,
    field: keyof ReferenceEntry,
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
        <h3 className="text-lg font-semibold">References</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Reference
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Reference #{index + 1}</h4>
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
                label="Name"
                placeholder="John Smith"
                value={entry.name}
                onChange={(v) => handleUpdateEntry(entry.id, 'name', v)}
              />
              <TextField
                label="Relationship"
                placeholder="Manager, Professor, Colleague, etc."
                value={entry.relationship}
                onChange={(v) => handleUpdateEntry(entry.id, 'relationship', v)}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                label="Position / Title"
                placeholder="Senior Manager"
                value={entry.position}
                onChange={(v) => handleUpdateEntry(entry.id, 'position', v)}
              />
              <TextField
                label="Company / Organization"
                placeholder="Tech Corp Inc"
                value={entry.company}
                onChange={(v) => handleUpdateEntry(entry.id, 'company', v)}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                label="Email"
                type="email"
                placeholder="john@example.com"
                value={entry.email}
                onChange={(v) => handleUpdateEntry(entry.id, 'email', v)}
              />
              <TextField
                label="Phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={entry.phone}
                onChange={(v) => handleUpdateEntry(entry.id, 'phone', v)}
              />
            </div>
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No references added yet. Click &quot;Add Reference&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
