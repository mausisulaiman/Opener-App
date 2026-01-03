import React, { useState } from 'react';
import { FileText, Star, Zap, ArrowRight, Sparkles } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { AddOnServicesModal } from './AddOnServicesModal';
import { Link } from 'react-router-dom';
interface AddOnServicesCTAProps {
  userId: string;
  variant?: 'compact' | 'full';
}
export function AddOnServicesCTA({
  userId,
  variant = 'compact'
}: AddOnServicesCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialCategory, setInitialCategory] = useState<'epk' | 'press_kit' | 'priority_review'>('epk');
  const handleServiceClick = (category: 'epk' | 'press_kit' | 'priority_review') => {
    setInitialCategory(category);
    setIsModalOpen(true);
  };
  if (variant === 'compact') {
    return <>
        <Card className="p-5 bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 dark:from-purple-950/20 dark:via-pink-950/20 dark:to-orange-950/20 border-2 border-purple-200 dark:border-purple-900/50">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1 flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-purple-600 dark:text-purple-400" />
                Professional Services
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                EPK design, press kit review, priority applications
              </p>
            </div>
            <Link to="/services">
              <Button size="sm" variant="outline">
                View All
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => handleServiceClick('epk')} className="p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all text-center group">
              <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-medium text-gray-900 dark:text-white">
                EPK Design
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">$149+</p>
            </button>

            <button onClick={() => handleServiceClick('press_kit')} className="p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all text-center group">
              <Star className="w-5 h-5 text-amber-600 dark:text-amber-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-medium text-gray-900 dark:text-white">
                Review
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">$99</p>
            </button>

            <button onClick={() => handleServiceClick('priority_review')} className="p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all text-center group">
              <Zap className="w-5 h-5 text-green-600 dark:text-green-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-medium text-gray-900 dark:text-white">
                Priority
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">$29</p>
            </button>
          </div>
        </Card>

        <AddOnServicesModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} userId={userId} initialCategory={initialCategory} />
      </>;
  }
  return <>
      <Card className="p-6 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-purple-950/20 dark:via-pink-950/20 dark:to-orange-950/20 border-2 border-purple-200 dark:border-purple-900/50">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              Professional Add-On Services
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Stand out with expert services designed to boost your career
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button onClick={() => handleServiceClick('epk')} className="p-4 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all text-left group border-2 border-transparent hover:border-indigo-200 dark:hover:border-indigo-900/50">
            <FileText className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-bold text-gray-900 dark:text-white mb-1">
              EPK Design
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              Professional press kits
            </p>
            <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
              $149-299
            </p>
          </button>

          <button onClick={() => handleServiceClick('press_kit')} className="p-4 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all text-left group border-2 border-transparent hover:border-amber-200 dark:hover:border-amber-900/50">
            <Star className="w-6 h-6 text-amber-600 dark:text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-bold text-gray-900 dark:text-white mb-1">
              Press Kit Review
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              Expert optimization
            </p>
            <p className="text-lg font-bold text-amber-600 dark:text-amber-400">
              $99
            </p>
          </button>

          <button onClick={() => handleServiceClick('priority_review')} className="p-4 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all text-left group border-2 border-transparent hover:border-green-200 dark:hover:border-green-900/50">
            <Zap className="w-6 h-6 text-green-600 dark:text-green-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-bold text-gray-900 dark:text-white mb-1">
              Priority Review
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              24-hour fast-track
            </p>
            <p className="text-lg font-bold text-green-600 dark:text-green-400">
              $29
            </p>
          </button>
        </div>

        <Link to="/services">
          <Button fullWidth className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none">
            View All Services
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </Card>

      <AddOnServicesModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} userId={userId} initialCategory={initialCategory} />
    </>;
}