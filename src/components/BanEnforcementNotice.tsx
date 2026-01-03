import React from 'react';
import { AlertTriangle, Shield, FileText } from 'lucide-react';
import { Card } from './ui/Card';
export function BanEnforcementNotice() {
  return <Card className="p-6 border-2 border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/20">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
          <Shield className="w-6 h-6 text-amber-600 dark:text-amber-400" />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-bold text-amber-900 dark:text-amber-100 mb-2">
            Community Standards & Account Enforcement
          </h3>

          <p className="text-sm text-amber-800 dark:text-amber-200 mb-4">
            By creating an account, you agree to follow our community standards.
            Violations may result in warnings, temporary suspension, or
            permanent ban.
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800 dark:text-amber-200">
                <strong>Prohibited Activities:</strong> Spam, harassment, fraud,
                fake profiles, bot activity, payment fraud, no-show patterns,
                inappropriate content
              </div>
            </div>

            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800 dark:text-amber-200">
                <strong>Enforcement Actions:</strong> 3 warnings = 7-day ban •
                Multiple violations = 30-90 day ban • Severe violations =
                permanent ban
              </div>
            </div>

            <div className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800 dark:text-amber-200">
                <strong>Appeal Process:</strong> Banned users can submit an
                appeal through their account settings. Appeals are reviewed
                within 3-5 business days.
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-amber-200 dark:border-amber-900/50">
            <p className="text-xs text-amber-700 dark:text-amber-300">
              We maintain a safe, professional community for all users. Repeated
              violations will result in permanent account termination. For
              questions, contact{' '}
              <a href="mailto:support@opener.app" className="underline hover:text-amber-900 dark:hover:text-amber-100">
                support@opener.app
              </a>
            </p>
          </div>
        </div>
      </div>
    </Card>;
}