import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle, XCircle, Loader2, Info } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
interface ImportResult {
  success: boolean;
  imported: number;
  skipped: number;
  errors: string[];
}
export function DataImport() {
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };
  const handleFile = (file: File) => {
    // Validate file type
    const validTypes = ['application/json', 'text/csv', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload a JSON, CSV, or PDF file');
      return;
    }
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }
    setFile(file);
    setResult(null);
  };
  const handleImport = async () => {
    if (!file) return;
    setImporting(true);
    setResult(null);
    try {
      // Simulate import process
      await new Promise(resolve => setTimeout(resolve, 2000));
      // In production, this would parse the file and import data
      const mockResult: ImportResult = {
        success: true,
        imported: 42,
        skipped: 3,
        errors: ['Row 15: Invalid date format', 'Row 23: Missing required field', 'Row 31: Duplicate entry']
      };
      setResult(mockResult);
    } catch (error) {
      setResult({
        success: false,
        imported: 0,
        skipped: 0,
        errors: ['Import failed. Please check your file format and try again.']
      });
    } finally {
      setImporting(false);
    }
  };
  const handleReset = () => {
    setFile(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  return <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Import Data
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Upload a file to import your data. Supported formats: JSON, CSV, PDF
        </p>
      </div>

      {/* Upload Area */}
      {!file && <Card className={`p-8 border-2 border-dashed transition-all ${dragActive ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' : 'border-gray-300 dark:border-gray-700'}`} onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}>
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-gray-600 dark:text-gray-400" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Upload a file
            </h3>

            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Drag and drop your file here, or click to browse
            </p>

            <input ref={fileInputRef} type="file" onChange={handleChange} accept=".json,.csv,.pdf" className="hidden" />

            <Button onClick={() => fileInputRef.current?.click()} variant="outline">
              Choose File
            </Button>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
              Maximum file size: 10MB
            </p>
          </div>
        </Card>}

      {/* File Preview */}
      {file && !result && <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {file.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>

            <button onClick={handleReset} className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400">
              <XCircle className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-start gap-3 p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900/50 rounded-lg mb-6">
            <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-800 dark:text-yellow-200">
              <p className="font-medium mb-1">Before importing:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Make sure your file format matches our template</li>
                <li>Duplicate entries will be skipped</li>
                <li>Invalid data will be reported in the results</li>
                <li>This action cannot be undone</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleReset} variant="outline" fullWidth>
              Cancel
            </Button>
            <Button onClick={handleImport} disabled={importing} fullWidth>
              {importing ? <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Importing...
                </> : <>
                  <Upload className="w-5 h-5 mr-2" />
                  Import Data
                </>}
            </Button>
          </div>
        </Card>}

      {/* Import Results */}
      {result && <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            {result.success ? <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div> : <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>}

            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {result.success ? 'Import Complete' : 'Import Failed'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {result.success ? `Successfully imported ${result.imported} items` : 'There were errors during the import process'}
              </p>
            </div>
          </div>

          {/* Statistics */}
          {result.success && <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                  {result.imported}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Imported
                </p>
              </div>

              <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                  {result.skipped}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Skipped
                </p>
              </div>

              <div className="text-center p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                  {result.errors.length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Errors
                </p>
              </div>
            </div>}

          {/* Errors */}
          {result.errors.length > 0 && <div className="mb-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                Errors & Warnings
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {result.errors.map((error, index) => <div key={index} className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-800 dark:text-red-200">
                      {error}
                    </p>
                  </div>)}
              </div>
            </div>}

          <Button onClick={handleReset} fullWidth>
            Import Another File
          </Button>
        </Card>}

      {/* Info Box */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800 dark:text-blue-200">
          <p className="font-medium mb-1">Import Guidelines</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Use the export feature to get a template in the correct format
            </li>
            <li>Ensure all required fields are present in your file</li>
            <li>Date fields should be in ISO 8601 format (YYYY-MM-DD)</li>
            <li>Large imports may take several minutes to process</li>
          </ul>
        </div>
      </div>
    </div>;
}