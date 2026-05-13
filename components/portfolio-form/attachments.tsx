'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { FileUpload } from './file-upload';
import { Attachment } from '@/lib/portfolio-schema';
import { generateId } from '@/lib/storage';

interface AttachmentsProps {
  files: Attachment[];
  onChange: (files: Attachment[]) => void;
}

export function Attachments({ files, onChange }: AttachmentsProps) {
  const handleFileUpload = (file: {
    fileName: string;
    fileUrl: string;
    fileType: string;
  }) => {
    const newAttachment: Attachment = {
      id: generateId(),
      ...file,
      uploadedAt: new Date().toISOString(),
    };
    onChange([...files, newAttachment]);
  };

  const handleRemoveFile = (id: string) => {
    onChange(files.filter((file) => file.id !== id));
  };

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Attachments</h3>
      <FileUpload
        label="Upload Files (Resume, Certificates, etc.)"
        onFileUpload={handleFileUpload}
        files={files.map((f) => ({
          id: f.id,
          fileName: f.fileName,
          fileUrl: f.fileUrl,
        }))}
        onRemoveFile={handleRemoveFile}
        acceptedFileTypes=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip"
        maxFileSize={10}
      />
      <p className="mt-4 text-xs text-muted-foreground">
        Upload important documents like your resume, certificates, and other portfolio materials.
      </p>
    </Card>
  );
}
