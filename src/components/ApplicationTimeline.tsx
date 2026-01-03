import React from 'react';
import { Check, Clock, Circle, Eye, XCircle, AlertCircle } from 'lucide-react';
import { Application } from '../data/mockApplications';
interface ApplicationTimelineProps {
  application: Application;
}
export function ApplicationTimeline({
  application
}: ApplicationTimelineProps) {
  const steps = [{
    id: 'submitted',
    label: 'Submitted',
    icon: Circle
  }, {
    id: 'under_review',
    label: 'Under Review',
    icon: Eye
  }, {
    id: 'decision',
    label: 'Decision',
    icon: Check
  }];
  const getCurrentStepIndex = () => {
    if (application.status === 'expired') return 2;
    if (application.status === 'accepted' || application.status === 'denied') return 2;
    if (application.status === 'under_review') return 1;
    return 0;
  };
  const currentStepIndex = getCurrentStepIndex();
  const getStepStatus = (stepId: string, index: number) => {
    // Special case for expired
    if (application.status === 'expired' && index === 2) return 'expired';
    // Special case for denied
    if (application.status === 'denied' && index === 2) return 'denied';
    if (index < currentStepIndex) return 'completed';
    if (index === currentStepIndex) return 'current';
    return 'pending';
  };
  const getStepDate = (stepId: string) => {
    // Find the timestamp for this status in history
    if (stepId === 'decision') {
      const entry = application.statusHistory.find(h => ['accepted', 'denied', 'expired'].includes(h.status));
      return entry ? new Date(entry.timestamp).toLocaleDateString() : null;
    }
    const entry = application.statusHistory.find(h => h.status === stepId);
    return entry ? new Date(entry.timestamp).toLocaleDateString() : null;
  };
  return <div className="w-full">
      <div className="relative flex items-center justify-between w-full">
        {/* Progress Bar Background */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 dark:bg-gray-700 -z-10" />

        {/* Progress Bar Fill */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-600 dark:bg-indigo-500 -z-10 transition-all duration-500" style={{
        width: `${currentStepIndex / (steps.length - 1) * 100}%`
      }} />

        {steps.map((step, index) => {
        const status = getStepStatus(step.id, index);
        const date = getStepDate(step.id);
        let Icon = step.icon;
        let colorClass = 'bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400';
        let labelClass = 'text-gray-500 dark:text-gray-400';
        if (status === 'completed') {
          Icon = Check;
          colorClass = 'bg-indigo-600 text-white dark:bg-indigo-500';
          labelClass = 'text-indigo-600 dark:text-indigo-400 font-medium';
        } else if (status === 'current') {
          colorClass = 'bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-900/30 dark:bg-indigo-500';
          labelClass = 'text-indigo-600 dark:text-indigo-400 font-bold';
        } else if (status === 'denied') {
          Icon = XCircle;
          colorClass = 'bg-red-500 text-white';
          labelClass = 'text-red-600 dark:text-red-400 font-bold';
        } else if (status === 'expired') {
          Icon = AlertCircle;
          colorClass = 'bg-gray-500 text-white';
          labelClass = 'text-gray-600 dark:text-gray-400 font-bold';
        }
        // Override label for final step
        let label = step.label;
        if (step.id === 'decision') {
          if (application.status === 'accepted') label = 'Accepted';
          if (application.status === 'denied') label = 'Denied';
          if (application.status === 'expired') label = 'Expired';
        }
        return <div key={step.id} className="flex flex-col items-center bg-white dark:bg-gray-800 px-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${colorClass}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="mt-2 text-center">
                <div className={`text-xs ${labelClass}`}>{label}</div>
                {date && <div className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                    {date}
                  </div>}
              </div>
            </div>;
      })}
      </div>

      {/* Read Receipt (only show if viewed but not yet decided) */}
      {application.viewedAt && application.status === 'under_review' && <div className="mt-4 flex items-center justify-center text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 py-1 px-3 rounded-full w-fit mx-auto">
          <Eye className="w-3 h-3 mr-1.5" />
          Promoter viewed {new Date(application.viewedAt).toLocaleDateString()}
        </div>}
    </div>;
}