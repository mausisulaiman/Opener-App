import React, { useState, createElement, Component } from 'react';
import { Download, FileText, Database, Calendar, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
interface ExportOption {
  id: string;
  label: string;
  description: string;
  icon: ComponentType<{
    className?: string;
  }>;
  formats: ('json' | 'csv' | 'pdf')[];
}
const EXPORT_OPTIONS: ExportOption[] = [{
  id: 'profile',
  label: 'Profile Data',
  description: 'Your account information, bio, and settings',
  icon: FileText,
  formats: ['json', 'pdf']
}, {
  id: 'applications',
  label: 'Applications',
  description: 'All your opening act applications and their status',
  icon: Database,
  formats: ['json', 'csv', 'pdf']
}, {
  id: 'messages',
  label: 'Messages',
  description: 'Your message history and conversations',
  icon: Database,
  formats: ['json', 'csv']
}, {
  id: 'shows',
  label: 'Shows & Bookings',
  description: 'Your show history and booking details',
  icon: Calendar,
  formats: ['json', 'csv', 'pdf']
}, {
  id: 'analytics',
  label: 'Analytics Data',
  description: 'Performance metrics and statistics',
  icon: Database,
  formats: ['json', 'csv']
}];
export function DataExport() {
  const [selectedOptions, setSelectedOptions] = useState<Set<string>>(new Set());
  const [selectedFormat, setSelectedFormat] = useState<'json' | 'csv' | 'pdf'>('json');
  const [exporting, setExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);
  const toggleOption = (optionId: string) => {
    const newSelected = new Set(selectedOptions);
    if (newSelected.has(optionId)) {
      newSelected.delete(optionId);
    } else {
      newSelected.add(optionId);
    }
    setSelectedOptions(newSelected);
  };
  const selectAll = () => {
    setSelectedOptions(new Set(EXPORT_OPTIONS.map(opt => opt.id)));
  };
  const deselectAll = () => {
    setSelectedOptions(new Set());
  };
  const handleExport = async () => {
    setExporting(true);
    setExportComplete(false);
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      // In production, this would call the API to generate and download the export
      const exportData = {
        timestamp: new Date().toISOString(),
        format: selectedFormat,
        data: Array.from(selectedOptions)
      };
      // Create and download file
      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `opener-export-${Date.now()}.${selectedFormat}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setExportComplete(true);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExporting(false);
    }
  };
  const availableFormats = EXPORT_OPTIONS.filter(opt => selectedOptions.has(opt.id)).reduce((formats, opt) => {
    opt.formats.forEach(format => formats.add(format));
    return formats;
  }, new Set<'json' | 'csv' | 'pdf'>());
  return <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Export Your Data
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Download a copy of your data in your preferred format. This may take a
          few minutes depending on the amount of data.
        </p>
      </div>

      {/* Select All / Deselect All */}
      <div className="flex gap-3">
        <Button onClick={selectAll} variant="outline" size="sm">
          Select All
        </Button>
        <Button onClick={deselectAll} variant="outline" size="sm">
          Deselect All
        </Button>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EXPORT_OPTIONS.map(option => {
        const Icon = option.icon;
        const isSelected = selectedOptions.has(option.id);
        return <Card key={option.id} className={`p-4 cursor-pointer transition-all ${isSelected ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' : 'hover:border-gray-300 dark:hover:border-gray-600'}`} onClick={() => toggleOption(option.id)}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${isSelected ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {option.label}
                    </h3>
                    {isSelected && <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {option.description}
                  </p>
                  <div className="flex gap-1 mt-2">
                    {option.formats.map(format => <span key={format} className="text-xs px-2 py-0.5 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded uppercase">
                        {format}
                      </span>)}
                  </div>
                </div>
              </div>
            </Card>;
      })}
      </div>

      {/* Format Selection */}
      {selectedOptions.size > 0 && <Card className="p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            Select Export Format
          </h3>

          <div className="grid grid-cols-3 gap-3">
            {(['json', 'csv', 'pdf'] as const).map(format => {
          const isAvailable = availableFormats.has(format);
          const isSelected = selectedFormat === format;
          return <button key={format} onClick={() => isAvailable && setSelectedFormat(format)} disabled={!isAvailable} className={`p-4 rounded-lg border-2 transition-all ${isSelected ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' : isAvailable ? 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600' : 'border-gray-200 dark:border-gray-700 opacity-50 cursor-not-allowed'}`}>
                  <div className="text-center">
                    <p className="font-semibold text-gray-900 dark:text-white uppercase mb-1">
                      {format}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {format === 'json' && 'Machine-readable'}
                      {format === 'csv' && 'Spreadsheet'}
                      {format === 'pdf' && 'Document'}
                    </p>
                  </div>
                </button>;
        })}
          </div>
        </Card>}

      {/* Export Button */}
      {selectedOptions.size > 0 && <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              {selectedOptions.size}{' '}
              {selectedOptions.size === 1 ? 'item' : 'items'} selected
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Format: {selectedFormat.toUpperCase()}
            </p>
          </div>

          <Button onClick={handleExport} disabled={exporting} size="lg">
            {exporting ? <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Exporting...
              </> : <>
                <Download className="w-5 h-5 mr-2" />
                Export Data
              </>}
          </Button>
        </div>}

      {/* Success Message */}
      {exportComplete && <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          <div>
            <p className="font-medium text-green-800 dark:text-green-200">
              Export Complete!
            </p>
            <p className="text-sm text-green-700 dark:text-green-300">
              Your data has been downloaded successfully.
            </p>
          </div>
        </div>}

      {/* Info Box */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
        <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800 dark:text-blue-200">
          <p className="font-medium mb-1">Data Privacy</p>
          <p>
            Your exported data is generated on-demand and not stored on our
            servers. The download link expires after 24 hours for security.
          </p>
        </div>
      </div>
    </div>;
}