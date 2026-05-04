import React from 'react';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { ShowLogistics, ChecklistItem } from '../data/mockLogistics';
import { Card } from './ui/Card';
interface ShowDayChecklistProps {
  logistics: ShowLogistics;
  onToggleItem: (itemId: string, completed: boolean) => void;
  readOnly?: boolean;
}
export function ShowDayChecklist({
  logistics,
  onToggleItem,
  readOnly = false
}: ShowDayChecklistProps) {
  const completedCount = logistics.checklist.filter(item => item.completed).length;
  const totalCount = logistics.checklist.length;
  const progress = totalCount > 0 ? completedCount / totalCount * 100 : 0;
  return <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Show Day Checklist
        </h3>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {completedCount} / {totalCount} complete
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-500" style={{
          width: `${progress}%`
        }} />
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          {progress === 100 ? 'All tasks complete! 🎉' : `${Math.round(progress)}% complete`}
        </p>
      </div>

      {/* Checklist Items */}
      <div className="space-y-3">
        {logistics.checklist.map(item => <ChecklistItemRow key={item.id} item={item} onToggle={completed => onToggleItem(item.id, completed)} readOnly={readOnly} />)}

        {/* Wellness Reminder */}
        <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-900/50 rounded-lg">
          <p className="text-xs text-indigo-700 dark:text-indigo-300 leading-relaxed">
            <span className="font-medium">Stay sharp:</span> Hydrate, eat
            something, and pace yourself. The best shows happen when everyone's
            taking care of themselves.
          </p>
        </div>
      </div>
    </Card>;
}
function ChecklistItemRow({
  item,
  onToggle,
  readOnly
}: {
  item: ChecklistItem;
  onToggle: (completed: boolean) => void;
  readOnly: boolean;
}) {
  return <div className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${item.completed ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50' : 'bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700'}`}>
      <button onClick={() => !readOnly && onToggle(!item.completed)} disabled={readOnly} className={`flex-shrink-0 mt-0.5 ${readOnly ? 'cursor-default' : 'cursor-pointer'}`}>
        {item.completed ? <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" /> : <Circle className="w-5 h-5 text-gray-400 dark:text-gray-600" />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <p className={`text-sm font-medium ${item.completed ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-white'}`}>
              {item.task}
            </p>
            {item.time && <div className="flex items-center gap-1 mt-1">
                <Clock className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {item.time}
                </span>
              </div>}
            {item.assignedTo && <span className="inline-block mt-1 text-xs px-2 py-0.5 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                {item.assignedTo}
              </span>}
          </div>
          {item.completedAt && <span className="text-xs text-gray-500 dark:text-gray-400">
              {new Date(item.completedAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
          })}
            </span>}
        </div>
      </div>
    </div>;
}