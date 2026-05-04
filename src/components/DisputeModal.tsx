import React, { useState } from 'react';
import { X, AlertTriangle, Upload } from 'lucide-react';
import { Button } from './ui/Button';
import { Select } from './ui/Select';
import { Show } from '../data/mockShows';
import { useAuth } from '../hooks/useAuth';
interface DisputeModalProps {
  isOpen: boolean;
  onClose: () => void;
  show: Show;
  againstUserId: string;
  againstUserName: string;
  againstUserType: 'artist' | 'promoter';
  onSubmit: (disputeData: any) => void;
}
export function DisputeModal({
  isOpen,
  onClose,
  show,
  againstUserId,
  againstUserName,
  againstUserType,
  onSubmit
}: DisputeModalProps) {
  const {
    user
  } = useAuth();
  const [disputeType, setDisputeType] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [evidence, setEvidence] = useState<string[]>([]);
  if (!isOpen || !user) return null;
  const disputeTypes = [{
    value: 'payment_issue',
    label: 'Payment Issue'
  }, {
    value: 'no_show_artist',
    label: 'Artist No-Show'
  }, {
    value: 'no_show_promoter',
    label: 'Promoter/Venue No-Show'
  }, {
    value: 'contract_breach',
    label: 'Contract Breach'
  }, {
    value: 'unprofessional_behavior',
    label: 'Unprofessional Behavior'
  }, {
    value: 'venue_issue',
    label: 'Venue/Equipment Issue'
  }, {
    value: 'technical_issue',
    label: 'Technical Issue'
  }, {
    value: 'other',
    label: 'Other'
  }];
  const handleSubmit = () => {
    if (!disputeType || !title || !description) {
      alert('Please fill in all required fields');
      return;
    }
    onSubmit({
      showId: show.id,
      showDetails: {
        venue: show.venue,
        date: show.date,
        headliner: show.headliner
      },
      filedBy: user.id,
      filedByName: user.type === 'artist' ? user.bandName || user.name : user.name,
      filedByType: user.type,
      againstUserId,
      againstUserName,
      againstUserType,
      type: disputeType,
      priority: disputeType === 'payment_issue' ? 'high' : 'medium',
      title,
      description,
      evidence
    });
    // Reset form
    setDisputeType('');
    setTitle('');
    setDescription('');
    setEvidence([]);
    onClose();
  };
  const handleAddEvidence = () => {
    const evidenceItem = prompt('Describe the evidence you have (e.g., "Contract showing payment terms", "Screenshots of messages"):');
    if (evidenceItem) {
      setEvidence(prev => [...prev, evidenceItem]);
    }
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              File a Dispute
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {show.venue} • {new Date(show.date).toLocaleDateString()}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Warning */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/50 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-800 dark:text-yellow-200">
                <p className="font-semibold mb-1">Before filing a dispute</p>
                <p>
                  Please try to resolve the issue directly with{' '}
                  {againstUserName} through messages. Disputes should only be
                  filed when direct communication has failed or the issue is
                  serious.
                </p>
              </div>
            </div>
          </div>

          {/* Dispute Against */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Filing dispute against:
            </p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {againstUserName}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 capitalize">
              {againstUserType}
            </p>
          </div>

          {/* Dispute Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Dispute Type *
            </label>
            <Select value={disputeType} onChange={e => setDisputeType(e.target.value)} options={[{
            value: '',
            label: 'Select a dispute type'
          }, ...disputeTypes]} />
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Dispute Title *
            </label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Brief summary of the issue" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Detailed Description *
            </label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Provide a detailed explanation of what happened, including dates, times, and any relevant details..." className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows={6} />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Be as specific as possible. Include any attempts you made to
              resolve the issue directly.
            </p>
          </div>

          {/* Evidence */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Evidence
            </label>
            <div className="space-y-2">
              {evidence.map((item, index) => <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="text-sm text-gray-900 dark:text-white">
                    {item}
                  </span>
                  <button onClick={() => setEvidence(prev => prev.filter((_, i) => i !== index))} className="text-red-600 hover:text-red-700 text-sm">
                    Remove
                  </button>
                </div>)}
              <Button variant="outline" onClick={handleAddEvidence} fullWidth>
                <Upload className="w-4 h-4 mr-2" />
                Add Evidence
              </Button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              List any evidence you have (contracts, screenshots, receipts,
              etc.). You can upload files after submitting.
            </p>
          </div>

          {/* Info */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg p-4">
            <div className="text-sm text-blue-800 dark:text-blue-200">
              <p className="font-semibold mb-1">What happens next?</p>
              <ul className="space-y-1">
                <li>
                  • Our support team will review your dispute within 24-48 hours
                </li>
                <li>
                  • Both parties will be able to communicate through the dispute
                  thread
                </li>
                <li>• We'll work to mediate and find a fair resolution</li>
                <li>
                  • You'll receive updates via email and in-app notifications
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex gap-3">
          <Button variant="ghost" onClick={onClose} fullWidth>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!disputeType || !title || !description} fullWidth>
            Submit Dispute
          </Button>
        </div>
      </div>
    </div>;
}