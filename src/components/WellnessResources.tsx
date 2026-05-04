import React from 'react';
import { Heart, Phone, ExternalLink } from 'lucide-react';
import { Card } from './ui/Card';
export function WellnessResources() {
  return <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-900/50">
      <div className="flex items-start gap-3 mb-4">
        <div className="p-2 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg">
          <Heart className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
            You're Not Alone
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            The music industry can be intense. If you or someone you know needs
            support, these resources are here to help.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <a href="https://www.musicares.org" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all group">
          <div>
            <p className="font-medium text-gray-900 dark:text-white text-sm">
              MusiCares
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Health, financial & personal emergencies
            </p>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
        </a>

        <a href="tel:1-800-662-4357" className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all group">
          <div>
            <p className="font-medium text-gray-900 dark:text-white text-sm">
              SAMHSA National Helpline
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              1-800-662-HELP (4357) • 24/7 • Free & confidential
            </p>
          </div>
          <Phone className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
        </a>

        <a href="https://www.roadrecovery.org" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all group">
          <div>
            <p className="font-medium text-gray-900 dark:text-white text-sm">
              Road Recovery
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Support for musicians in recovery
            </p>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
        </a>

        <div className="pt-3 border-t border-indigo-200 dark:border-indigo-900/50">
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            If you're in crisis, text{' '}
            <span className="font-medium text-gray-700 dark:text-gray-300">
              HOME
            </span>{' '}
            to{' '}
            <span className="font-medium text-gray-700 dark:text-gray-300">
              741741
            </span>{' '}
            to reach the Crisis Text Line, or call{' '}
            <span className="font-medium text-gray-700 dark:text-gray-300">
              988
            </span>{' '}
            for the Suicide & Crisis Lifeline.
          </p>
        </div>
      </div>
    </Card>;
}