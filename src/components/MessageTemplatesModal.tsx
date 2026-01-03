import React, { useState } from 'react';
import { X, MessageSquare, Plus, Trash2, Copy } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { MessageTemplate } from '../hooks/useEnhancedMessaging';
interface MessageTemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  templates: MessageTemplate[];
  onUseTemplate: (templateId: string) => void;
  onCreateTemplate: (name: string, content: string, category: MessageTemplate['category']) => void;
  onDeleteTemplate: (templateId: string) => void;
}
export function MessageTemplatesModal({
  isOpen,
  onClose,
  templates,
  onUseTemplate,
  onCreateTemplate,
  onDeleteTemplate
}: MessageTemplatesModalProps) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateContent, setNewTemplateContent] = useState('');
  const [newTemplateCategory, setNewTemplateCategory] = useState<MessageTemplate['category']>('general');
  const [selectedCategory, setSelectedCategory] = useState<MessageTemplate['category'] | 'all'>('all');
  if (!isOpen) return null;
  const handleCreate = () => {
    if (newTemplateName && newTemplateContent) {
      onCreateTemplate(newTemplateName, newTemplateContent, newTemplateCategory);
      setNewTemplateName('');
      setNewTemplateContent('');
      setNewTemplateCategory('general');
      setShowCreateForm(false);
    }
  };
  const filteredTemplates = selectedCategory === 'all' ? templates : templates.filter(t => t.category === selectedCategory);
  const getCategoryColor = (category: MessageTemplate['category']) => {
    switch (category) {
      case 'booking':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'logistics':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'payment':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };
  return <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Message Templates
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Quick replies for common messages
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {/* Category Filter */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {['all', 'booking', 'logistics', 'payment', 'general'].map(category => <button key={category} onClick={() => setSelectedCategory(category as any)} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === category ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>)}
          </div>

          {/* Create Template Form */}
          {showCreateForm ? <Card className="p-4 mb-6 bg-gray-50 dark:bg-gray-800/50">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Create New Template
              </h3>
              <div className="space-y-4">
                <Input label="Template Name" value={newTemplateName} onChange={e => setNewTemplateName(e.target.value)} placeholder="e.g., Booking Confirmation" />
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <select value={newTemplateCategory} onChange={e => setNewTemplateCategory(e.target.value as any)} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
                    <option value="booking">Booking</option>
                    <option value="logistics">Logistics</option>
                    <option value="payment">Payment</option>
                    <option value="general">General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Message Content
                  </label>
                  <textarea value={newTemplateContent} onChange={e => setNewTemplateContent(e.target.value)} placeholder="Use [VARIABLE] for placeholders" rows={4} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white resize-none" />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleCreate} size="sm">
                    Create Template
                  </Button>
                  <Button onClick={() => setShowCreateForm(false)} variant="outline" size="sm">
                    Cancel
                  </Button>
                </div>
              </div>
            </Card> : <Button onClick={() => setShowCreateForm(true)} variant="outline" size="sm" className="mb-6">
              <Plus className="w-4 h-4 mr-2" />
              Create New Template
            </Button>}

          {/* Templates List */}
          <div className="space-y-3">
            {filteredTemplates.length === 0 ? <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                No templates in this category
              </p> : filteredTemplates.map(template => <Card key={template.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-gray-900 dark:text-white">
                          {template.name}
                        </h3>
                        <Badge className={getCategoryColor(template.category)}>
                          {template.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                        {template.content}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                        Used {template.usageCount} times
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button onClick={() => {
                  onUseTemplate(template.id);
                  onClose();
                }} className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300" title="Use template">
                        <Copy className="w-5 h-5" />
                      </button>
                      <button onClick={() => onDeleteTemplate(template.id)} className="text-gray-400 hover:text-red-600 dark:hover:text-red-400" title="Delete template">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </Card>)}
          </div>
        </div>
      </Card>
    </div>;
}