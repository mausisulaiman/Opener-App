import React, { useState } from 'react';
import { X, FileText, AlertTriangle, Info, CheckCircle2, Sparkles, Scale } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { CONTRACT_SERVICES, ContractFinding } from '../hooks/useInsuranceAndLegal';
interface ContractReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (contractText: string, reviewType: 'ai' | 'legal') => void;
}
export function ContractReviewModal({
  isOpen,
  onClose,
  onSubmit
}: ContractReviewModalProps) {
  const [contractText, setContractText] = useState('');
  const [reviewType, setReviewType] = useState<'ai' | 'legal'>('ai');
  const [isReviewing, setIsReviewing] = useState(false);
  const [findings, setFindings] = useState<ContractFinding[]>([]);
  const [showResults, setShowResults] = useState(false);
  const handleSubmit = async () => {
    setIsReviewing(true);
    await onSubmit(contractText, reviewType);
    // Simulate review completion
    setTimeout(() => {
      setIsReviewing(false);
      setShowResults(true);
      // Mock findings would come from the hook
      setFindings([{
        severity: 'critical',
        category: 'liability',
        issue: 'No liability insurance provisions found',
        recommendation: 'Add liability insurance requirements and indemnification clauses'
      }, {
        severity: 'warning',
        category: 'payment',
        issue: 'Non-refundable deposit clause detected',
        recommendation: 'Consider negotiating partial refund terms',
        clauseText: 'Deposit is non-refundable under all circumstances'
      }]);
    }, 3000);
  };
  if (!isOpen) return null;
  const selectedService = reviewType === 'ai' ? CONTRACT_SERVICES.ai_review : CONTRACT_SERVICES.legal_review;
  if (showResults) {
    return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <Card className="w-full max-w-3xl my-8">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  Contract Review Results
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {findings.length} issues found
                </p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
            {findings.map((finding, i) => {
            const Icon = finding.severity === 'critical' ? AlertTriangle : finding.severity === 'warning' ? Info : CheckCircle2;
            const colorClass = finding.severity === 'critical' ? 'border-red-500 bg-red-50 dark:bg-red-950/20' : finding.severity === 'warning' ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20' : 'border-blue-500 bg-blue-50 dark:bg-blue-950/20';
            return <div key={i} className={`p-4 border-2 rounded-xl ${colorClass}`}>
                  <div className="flex items-start gap-3">
                    <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${finding.severity === 'critical' ? 'text-red-600 dark:text-red-400' : finding.severity === 'warning' ? 'text-yellow-600 dark:text-yellow-400' : 'text-blue-600 dark:text-blue-400'}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={`text-xs ${finding.severity === 'critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : finding.severity === 'warning' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                          {finding.severity.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {finding.category}
                        </Badge>
                      </div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                        {finding.issue}
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                        {finding.recommendation}
                      </p>
                      {finding.clauseText && <div className="p-2 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 text-xs text-gray-600 dark:text-gray-400 italic">
                          "{finding.clauseText}"
                        </div>}
                    </div>
                  </div>
                </div>;
          })}
          </div>

          <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
            <Button onClick={onClose} fullWidth>
              Close
            </Button>
          </div>
        </Card>
      </div>;
  }
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <Card className="w-full max-w-3xl my-8">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                Contract Review
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get your contract analyzed by AI or legal professionals
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Review Type Selection */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">
              Choose Review Type
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setReviewType('ai')} className={`p-4 border-2 rounded-xl text-left transition-all ${reviewType === 'ai' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-bold text-gray-900 dark:text-white">
                    {CONTRACT_SERVICES.ai_review.name}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {CONTRACT_SERVICES.ai_review.description}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${CONTRACT_SERVICES.ai_review.price}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {CONTRACT_SERVICES.ai_review.turnaround}
                  </span>
                </div>
              </button>

              <button onClick={() => setReviewType('legal')} className={`p-4 border-2 rounded-xl text-left transition-all ${reviewType === 'legal' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Scale className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-bold text-gray-900 dark:text-white">
                    {CONTRACT_SERVICES.legal_review.name}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {CONTRACT_SERVICES.legal_review.description}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${CONTRACT_SERVICES.legal_review.price}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {CONTRACT_SERVICES.legal_review.turnaround}
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Contract Text Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Paste Contract Text
            </label>
            <textarea value={contractText} onChange={e => setContractText(e.target.value)} placeholder="Paste your contract text here..." rows={12} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 text-sm font-mono" />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              All contract information is encrypted and confidential
            </p>
          </div>
        </div>

        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} fullWidth>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={!contractText.trim() || isReviewing} fullWidth className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
              {isReviewing ? 'Analyzing Contract...' : <>
                  <FileText className="w-4 h-4 mr-2" />
                  Review Contract (${selectedService.price})
                </>}
            </Button>
          </div>
        </div>
      </Card>
    </div>;
}