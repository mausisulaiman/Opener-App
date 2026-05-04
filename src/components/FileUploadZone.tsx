import React, { useCallback, useState } from 'react';
import { Upload, File, X, FileText, Image, FileCheck } from 'lucide-react';
import { Button } from './ui/Button';
interface FileUploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  maxFiles?: number;
  maxSizeMB?: number;
  acceptedTypes?: string[];
}
export function FileUploadZone({
  onFilesSelected,
  maxFiles = 5,
  maxSizeMB = 10,
  acceptedTypes = ['image/*', 'application/pdf', '.doc', '.docx']
}: FileUploadZoneProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);
  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);
  const validateFiles = (files: File[]): boolean => {
    setError(null);
    if (files.length > maxFiles) {
      setError(`Maximum ${maxFiles} files allowed`);
      return false;
    }
    const maxSize = maxSizeMB * 1024 * 1024;
    const oversized = files.find(f => f.size > maxSize);
    if (oversized) {
      setError(`File "${oversized.name}" exceeds ${maxSizeMB}MB limit`);
      return false;
    }
    return true;
  };
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (validateFiles(files)) {
      setSelectedFiles(files);
      onFilesSelected(files);
    }
  }, [maxFiles, maxSizeMB, onFilesSelected]);
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (validateFiles(files)) {
      setSelectedFiles(files);
      onFilesSelected(files);
    }
  };
  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    onFilesSelected(newFiles);
  };
  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return Image;
    if (file.type === 'application/pdf') return FileText;
    return File;
  };
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };
  return <div className="space-y-4">
      <div onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${isDragging ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'}`}>
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          Drag and drop files here, or click to browse
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
          Max {maxFiles} files, {maxSizeMB}MB each
        </p>
        <input type="file" multiple accept={acceptedTypes.join(',')} onChange={handleFileSelect} className="hidden" id="file-upload" />
        <label htmlFor="file-upload">
          <Button as="span" size="sm" variant="outline">
            Choose Files
          </Button>
        </label>
      </div>

      {error && <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg text-sm text-red-800 dark:text-red-200">
          {error}
        </div>}

      {selectedFiles.length > 0 && <div className="space-y-2">
          {selectedFiles.map((file, index) => {
        const Icon = getFileIcon(file);
        return <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {formatFileSize(file.size)}
                  </p>
                </div>
                <button onClick={() => removeFile(index)} className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>;
      })}
        </div>}
    </div>;
}