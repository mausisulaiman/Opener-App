import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Clock, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import { Dispute } from '../data/mockDisputes';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
interface DisputeCardProps {
  dispute: Dispute;
  currentUserId: string;
}
export function DisputeCard({
  dispute,
  currentUserId
}: DisputeCardProps) {
  const isFiledByUser = dispute.filedBy === currentUserId;
  const otherParty = isFiledByUser ? dispute.againstUserName : dispute.filedByName;
  const getStatusIcon = () => {
    switch (dispute.status) {
      case 'open':
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'under_review':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'resolved':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'closed':
        return <XCircle className="w-5 h-5 text-gray-500" />;
    }
  };
  const getStatusBadge = () => {
    switch (dispute.status) {
      case 'open':
        return <Badge variant="default" className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
            Open
          </Badge>;
      case 'under_review':
        return <Badge variant="default" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            Under Review
          </Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
      case 'closed':
        return <Badge variant="outline">Closed</Badge>;
    }
  };
  const getPriorityBadge = () => {
    switch (dispute.priority) {
      case 'high':
        return <Badge variant="default" className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
            High Priority
          </Badge>;
      case 'medium':
        return <Badge variant="default" className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
            Medium
          </Badge>;
      case 'low':
        return <Badge variant="outline">Low Priority</Badge>;
    }
  };
  const getDisputeTypeLabel = () => {
    const types: Record<string, string> = {
      payment_issue: 'Payment Issue',
      no_show_artist: 'Artist No-Show',
      no_show_promoter: 'Promoter No-Show',
      contract_breach: 'Contract Breach',
      unprofessional_behavior: 'Unprofessional Behavior',
      venue_issue: 'Venue Issue',
      technical_issue: 'Technical Issue',
      other: 'Other'
    };
    return types[dispute.type] || dispute.type;
  };
  return <Link to={`/disputes/${dispute.id}`}>
      <Card className="p-6 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 hover:shadow-lg">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            {getStatusIcon()}
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                {dispute.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {getDisputeTypeLabel()} • {dispute.showDetails.venue}
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {dispute.description}
        </p>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          {getStatusBadge()}
          {getPriorityBadge()}
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="text-gray-600 dark:text-gray-400">
            {isFiledByUser ? <span>
                Against:{' '}
                <span className="font-medium text-gray-900 dark:text-white">
                  {otherParty}
                </span>
              </span> : <span>
                Filed by:{' '}
                <span className="font-medium text-gray-900 dark:text-white">
                  {otherParty}
                </span>
              </span>}
          </div>
          <div className="text-gray-500 dark:text-gray-500">
            {new Date(dispute.filedAt).toLocaleDateString()}
          </div>
        </div>

        {dispute.messages.length > 0 && <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {dispute.messages.length}{' '}
              {dispute.messages.length === 1 ? 'message' : 'messages'}
              {dispute.messages.length > 0 && <span className="ml-2">
                  • Last update:{' '}
                  {new Date(dispute.lastUpdated).toLocaleDateString()}
                </span>}
            </p>
          </div>}
      </Card>
    </Link>;
}