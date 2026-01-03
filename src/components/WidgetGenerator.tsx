import React, { useState } from 'react';
import { Code, Copy, Check, Eye, Settings } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
interface WidgetGeneratorProps {
  promoterId: string;
  promoterName: string;
}
export function WidgetGenerator({
  promoterId,
  promoterName
}: WidgetGeneratorProps) {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showPreview, setShowPreview] = useState(false);
  const widgetUrl = `${window.location.origin}/widget/${promoterId}`;
  const embedCode = `<!-- Opener Widget -->
<iframe 
  src="${widgetUrl}?theme=${theme}"
  width="100%" 
  height="600" 
  frameborder="0"
  style="border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
  title="${promoterName} - Opening Slots"
></iframe>`;
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  return <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <Code className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Website Widget
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Embed your openings directly on your website
          </p>
        </div>
        <Badge variant="secondary">Beta</Badge>
      </div>

      {/* Settings */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Widget Theme
          </label>
          <div className="flex gap-2">
            <button onClick={() => setTheme('light')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${theme === 'light' ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
              Light
            </button>
            <button onClick={() => setTheme('dark')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${theme === 'dark' ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
              Dark
            </button>
          </div>
        </div>
      </div>

      {/* Code Block */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Embed Code
          </label>
          <Button size="sm" variant="ghost" onClick={() => setShowPreview(!showPreview)}>
            <Eye className="w-4 h-4 mr-2" />
            {showPreview ? 'Hide' : 'Show'} Preview
          </Button>
        </div>
        <div className="relative">
          <pre className="p-4 bg-gray-900 dark:bg-gray-950 rounded-xl overflow-x-auto text-sm text-gray-100 font-mono">
            <code>{embedCode}</code>
          </pre>
          <Button size="sm" onClick={copyCode} variant={copied ? 'secondary' : 'primary'} className="absolute top-3 right-3">
            {copied ? <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </> : <>
                <Copy className="w-4 h-4 mr-2" />
                Copy Code
              </>}
          </Button>
        </div>
      </div>

      {/* Preview */}
      {showPreview && <div className="border-2 border-gray-200 dark:border-gray-700 rounded-xl p-4 bg-gray-50 dark:bg-gray-800/50">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">
            Preview
          </p>
          <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-modern">
            <iframe src={`${widgetUrl}?theme=${theme}`} width="100%" height="400" frameBorder="0" title="Widget Preview" className="rounded-xl" />
          </div>
        </div>}

      {/* Instructions */}
      <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/50 rounded-xl">
        <h3 className="text-sm font-bold text-indigo-900 dark:text-indigo-300 mb-2">
          How to use:
        </h3>
        <ol className="text-sm text-indigo-800 dark:text-indigo-300 space-y-1 list-decimal list-inside">
          <li>Copy the embed code above</li>
          <li>
            Paste it into your website's HTML where you want the widget to
            appear
          </li>
          <li>The widget will automatically display your latest openings</li>
          <li>Updates in real-time when you post new openings</li>
        </ol>
      </div>
    </Card>;
}