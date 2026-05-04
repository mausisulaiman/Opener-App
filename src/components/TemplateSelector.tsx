import React, { useState } from 'react';
import { FileText, Star, Clock, Plus, Trash2, Edit2 } from 'lucide-react';
import { OpeningTemplate } from '../data/mockOpeningTemplates';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface TemplateSelectorProps {
  templates: OpeningTemplate[];
  onSelectTemplate: (template: OpeningTemplate) => void;
  onCreateNew: () => void;
  onEditTemplate?: (template: OpeningTemplate) => void;
  onDeleteTemplate?: (templateId: string) => void;
  onToggleFavorite?: (templateId: string) => void;
  maxTemplates?: number;
  currentCount?: number;
}
export function TemplateSelector({
  templates,
  onSelectTemplate,
  onCreateNew,
  onEditTemplate,
  onDeleteTemplate,
  onToggleFavorite,
  maxTemplates,
  currentCount
}: TemplateSelectorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const sortedTemplates = [...templates].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;
    return b.timesUsed - a.timesUsed;
  });
  const canCreateMore = maxTemplates === undefined || maxTemplates === -1 || (currentCount || 0) < maxTemplates;
  return <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Opening Templates
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {templates.length === 0 ? 'No templates yet. Create one to save time on recurring shows.' : 'Select a template to quickly create a new opening'}
          </p>
        </div>
        {canCreateMore && <Button size="sm" onClick={onCreateNew}>
            <Plus className="w-4 h-4 mr-2" />
            New Template
          </Button>}
      </div>

      {maxTemplates && maxTemplates !== -1 && <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>
              {currentCount || 0} / {maxTemplates}
            </strong>{' '}
            templates used
            {!canCreateMore && ' - Upgrade to create more templates'}
          </p>
        </div>}

      {templates.length === 0 ? <Card className="p-12 text-center border-dashed">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            No Templates Yet
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Create your first template to save time posting recurring shows
          </p>
          {canCreateMore && <Button onClick={onCreateNew}>
              <Plus className="w-4 h-4 mr-2" />
              Create First Template
            </Button>}
        </Card> : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedTemplates.map(template => <Card key={template.id} className={`p-4 cursor-pointer transition-all hover:shadow-lg ${selectedId === template.id ? 'border-indigo-500 dark:border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : ''}`} onClick={() => {
        setSelectedId(template.id);
        onSelectTemplate(template);
      }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {template.name}
                    </h4>
                    {template.isFavorite && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                  </div>
                  {template.description && <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                      {template.description}
                    </p>}
                </div>
                <div className="flex gap-1 ml-2">
                  {onToggleFavorite && <button onClick={e => {
              e.stopPropagation();
              onToggleFavorite(template.id);
            }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                      <Star className={`w-4 h-4 ${template.isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} />
                    </button>}
                  {onEditTemplate && <button onClick={e => {
              e.stopPropagation();
              onEditTemplate(template);
            }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                      <Edit2 className="w-4 h-4 text-gray-400" />
                    </button>}
                  {onDeleteTemplate && <button onClick={e => {
              e.stopPropagation();
              if (confirm(`Delete template "${template.name}"?`)) {
                onDeleteTemplate(template.id);
              }
            }} className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors">
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="outline" className="text-xs">
                  {template.venue}
                </Badge>
                {template.genre.slice(0, 2).map(genre => <Badge key={genre} variant="outline" className="text-xs">
                    {genre}
                  </Badge>)}
                <Badge variant="default" className="text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  {template.compensation === 'paid' && template.amount}
                  {template.compensation === 'door-split' && 'Door Split'}
                  {template.compensation === 'exposure' && 'Exposure'}
                </Badge>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>Used {template.timesUsed} times</span>
                </div>
                {template.lastUsed && <span>
                    Last: {new Date(template.lastUsed).toLocaleDateString()}
                  </span>}
              </div>
            </Card>)}
        </div>}
    </div>;
}