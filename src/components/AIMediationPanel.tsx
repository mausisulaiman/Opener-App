import React from 'react';
import { Brain, TrendingUp, Scale, CheckCircle2 } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { DisputeMediation } from '../hooks/useInsuranceAndLegal';
interface AIMediationPanelProps {
  mediation: DisputeMediation;
  onAcceptResolution?: () => void;
  onRequestHumanMediator?: () => void;
}
export function AIMediationPanel({
  mediation,
  onAcceptResolution,
  onRequestHumanMediator
}: AIMediationPanelProps) {
  if (mediation.status === 'analyzing') {
    return <Card className="p-6">
        <div className="text-center py-8">
          <Brain className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-pulse mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            AI Analyzing Dispute...
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Our AI is reviewing evidence and contract terms
          </p>
        </div>
      </Card>;
  }
  if (!mediation.aiAnalysis) return null;
  const {
    aiAnalysis
  } = mediation;
  return <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
            <Brain className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            AI Mediation Analysis
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Based on evidence and contract review
          </p>
        </div>
        <Badge className={`${aiAnalysis.confidence >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
          {aiAnalysis.confidence}% Confident
        </Badge>
      </div>

      {/* Summary */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
        <h4 className="font-bold text-gray-900 dark:text-white mb-2">
          Summary
        </h4>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {aiAnalysis.summary}
        </p>
      </div>

      {/* Fault Assessment */}
      <div className="mb-6">
        <h4 className="font-bold text-gray-900 dark:text-white mb-3">
          Fault Assessment
        </h4>
        <div className="space-y-3">
          {aiAnalysis.faultAssessment.map((assessment, i) => <div key={i} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-gray-900 dark:text-white">
                  {assessment.party}
                </span>
                <Badge className={assessment.percentage >= 60 ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}>
                  {assessment.percentage}% at fault
                </Badge>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                <div className={`h-2 rounded-full ${assessment.percentage >= 60 ? 'bg-red-500' : 'bg-yellow-500'}`} style={{
              width: `${assessment.percentage}%`
            }} />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {assessment.reasoning}
              </p>
            </div>)}
        </div>
      </div>

      {/* Recommended Resolution */}
      <div className="mb-6 p-4 bg-indigo-50 dark:bg-indigo-950/20 border-2 border-indigo-200 dark:border-indigo-900/50 rounded-xl">
        <div className="flex items-start gap-3">
          <Scale className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2">
              Recommended Resolution
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {aiAnalysis.recommendedResolution}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {onAcceptResolution && <Button onClick={onAcceptResolution} fullWidth className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-none">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Accept AI Recommendation
          </Button>}
        {onRequestHumanMediator && <Button onClick={onRequestHumanMediator} variant="outline" fullWidth>
            Request Human Mediator
          </Button>}
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 text-center">
        AI analysis is advisory only. Final resolution requires agreement from
        all parties.
      </p>
    </Card>;
}