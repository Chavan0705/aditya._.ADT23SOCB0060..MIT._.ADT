'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextField, DateField, TextAreaField, LinkInput } from './form-fields';
import { ProjectEntry } from '@/lib/portfolio-schema';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/storage';

interface ProjectsProps {
  entries: ProjectEntry[];
  onChange: (entries: ProjectEntry[]) => void;
}

export function Projects({ entries, onChange }: ProjectsProps) {
  const handleAddEntry = () => {
    onChange([
      ...entries,
      {
        id: generateId(),
        title: '',
        description: '',
        link: '',
        technologies: '',
        startDate: '',
        endDate: '',
      },
    ]);
  };

  const handleUpdateEntry = (
    id: string,
    field: keyof ProjectEntry,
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
        <h3 className="text-lg font-semibold">Projects</h3>
        <Button onClick={handleAddEntry} size="sm" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      </div>

      <div className="space-y-6">
        {entries.map((entry, index) => (
          <div key={entry.id} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Project #{index + 1}</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveEntry(entry.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <TextField
              label="Project Title"
              placeholder="E-Commerce Platform"
              value={entry.title}
              onChange={(v) => handleUpdateEntry(entry.id, 'title', v)}
            />

            <TextAreaField
              label="Description"
              placeholder="Describe your project, its features, and impact..."
              value={entry.description}
              onChange={(v) => handleUpdateEntry(entry.id, 'description', v)}
              rows={4}
            />

            <LinkInput
              label="Project Link / GitHub URL"
              placeholder="https://github.com/username/project-name"
              value={entry.link}
              onChange={(v) => handleUpdateEntry(entry.id, 'link', v)}
            />

            <TextField
              label="Technologies Used"
              placeholder="React, Node.js, MongoDB, etc."
              value={entry.technologies}
              onChange={(v) => handleUpdateEntry(entry.id, 'technologies', v)}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <DateField
                label="Start Date"
                value={entry.startDate}
                onChange={(v) => handleUpdateEntry(entry.id, 'startDate', v)}
              />
              <DateField
                label="End Date / Completion Date"
                value={entry.endDate}
                onChange={(v) => handleUpdateEntry(entry.id, 'endDate', v)}
              />
            </div>
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No projects added yet. Click &quot;Add Project&quot; to get started.
          </p>
        )}
      </div>
    </Card>
  );
}
