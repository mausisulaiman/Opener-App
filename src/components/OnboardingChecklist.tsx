import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, X, ChevronRight, Sparkles } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useOnboarding } from '../hooks/useOnboarding';
interface OnboardingChecklistProps {
  onDismiss?: () => void;
}
export function OnboardingChecklist({
  onDismiss
}: OnboardingChecklistProps) {
  const {
    steps,
    completedCount,
    totalCount,
    progress,
    isComplete,
    dismissOnboarding
  } = useOnboarding();
  const handleDismiss = () => {
    dismissOnboarding();
    onDismiss?.();
  };
  if (isComplete) return null;
  return <Card className="p-6 border-indigo-100 dark:border-indigo-900/50 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/20 dark:bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200/20 dark:bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Get Started with Opener
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Complete your profile to unlock all features
              </p>
            </div>
          </div>
          <button onClick={handleDismiss} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {completedCount} of {totalCount} completed
            </span>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500 ease-out" style={{
            width: `${progress}%`
          }} />
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-2">
          {steps.map(step => <Link key={step.id} to={step.link || '#'} className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200 group border border-gray-200 dark:border-gray-700">
              {step.completed ? <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" /> : <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600 flex-shrink-0" />}
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-medium ${step.completed ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-white'}`}>
                  {step.title}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {step.description}
                </div>
              </div>
              {!step.completed && <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex-shrink-0" />}
            </Link>)}
        </div>

        {/* Dismiss Button */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button variant="ghost" size="sm" fullWidth onClick={handleDismiss} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
            I'll do this later
          </Button>
        </div>
      </div>
    </Card>;
}