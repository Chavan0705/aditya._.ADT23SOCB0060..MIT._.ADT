'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField, DateField, TextAreaField, LinkInput } from './form-fields';
import { PublicationEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface PublicationsProps {
  entries: PublicationEntry[];
  onChange: (entries: PublicationEntry[]) => void;
}

export function Publications({ entries, onChange }: PublicationsProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        title: '',
        publisher: '',
        link: '',
        publicationDate: '',
        description: '',
      },
    ]);
  };

  const handleUpdateEntry = (
    id: string,
    field: keyof PublicationEntry,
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
        <h3 className="text-lg font-semibold">Publications / Research / White Papers</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Publication
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Publication #{index + 1}</h4>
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
              placeholder="Research Paper Title"
              value={entry.title}
              onChange={(v) => handleUpdateEntry(entry.id, 'title', v)}
            />

            <TextField
              label="Publisher / Journal"
              placeholder="IEEE, ACM, Medium, etc."
              value={entry.publisher}
              onChange={(v) => handleUpdateEntry(entry.id, 'publisher', v)}
            />

            <DateField
              label="Publication Date"
              value={entry.publicationDate}
              onChange={(v) => handleUpdateEntry(entry.id, 'publicationDate', v)}
            />

            <LinkInput
              label="Publication Link"
              placeholder="https://example.com/publication"
              value={entry.link}
              onChange={(v) => handleUpdateEntry(entry.id, 'link', v)}
            />

            <TextAreaField
              label="Description / Abstract"
              placeholder="Provide a brief description or abstract..."
              value={entry.description}
              onChange={(v) => handleUpdateEntry(entry.id, 'description', v)}
              rows={3}
            />
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No publications added yet. Click &quot;Add Publication&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
