import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle, Clock, CheckCircle, Send, Paperclip } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';
import { useDisputes } from '../hooks/useDisputes';
export function DisputeDetailPage() {
  const {
    disputeId
  } = useParams<{
    disputeId: string;
  }>();
  const {
    user
  } = useAuth();
  const {
    getDisputeById,
    addDisputeMessage
  } = useDisputes();
  const [newMessage, setNewMessage] = useState('');
  const dispute = disputeId ? getDisputeById(disputeId) : undefined;
  if (!dispute || !user) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Dispute not found
            </h2>
            <Link to="/disputes">
              <Button>Back to Disputes</Button>
            </Link>
          </div>
        </div>
      </div>;
  }
  const isFiledByUser = dispute.filedBy === user.id;
  const canMessage = dispute.status === 'open' || dispute.status === 'under_review';
  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    addDisputeMessage(dispute.id, {
      userId: user.id,
      userName: user.type === 'artist' ? user.bandName || user.name : user.name,
      userType: user.type,
      message: newMessage
    });
    setNewMessage('');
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
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Link to="/disputes" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Disputes
        </Link>

        {/* Dispute Header */}
        <Card className="p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {dispute.title}
                </h1>
                {getStatusBadge()}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span>{getDisputeTypeLabel()}</span>
                <span>•</span>
                <span>{dispute.showDetails.venue}</span>
                <span>•</span>
                <span>
                  {new Date(dispute.showDetails.date).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                Filed By
              </p>
              <p className="font-medium text-gray-900 dark:text-white">
                {dispute.filedByName}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 capitalize">
                {dispute.filedByType}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                Against
              </p>
              <p className="font-medium text-gray-900 dark:text-white">
                {dispute.againstUserName}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 capitalize">
                {dispute.againstUserType}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                Filed On
              </p>
              <p className="font-medium text-gray-900 dark:text-white">
                {new Date(dispute.filedAt).toLocaleDateString()}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                {new Date(dispute.filedAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card className="p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Description
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {dispute.description}
              </p>
            </Card>

            {/* Evidence */}
            {dispute.evidence.length > 0 && <Card className="p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Evidence
                </h2>
                <ul className="space-y-2">
                  {dispute.evidence.map((item, index) => <li key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <Paperclip className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>)}
                </ul>
              </Card>}

            {/* Resolution */}
            {dispute.resolution && <Card className="p-6 border-green-200 dark:border-green-900/50 bg-green-50/50 dark:bg-green-900/10">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      Resolution
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Resolved on{' '}
                      {dispute.resolvedAt && new Date(dispute.resolvedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {dispute.resolutionNotes && <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {dispute.resolutionNotes}
                  </p>}
              </Card>}

            {/* Messages */}
            <Card className="p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Communication Thread
              </h2>

              <div className="space-y-4 mb-6">
                {dispute.messages.length === 0 ? <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No messages yet. Start the conversation below.
                  </p> : dispute.messages.map(message => {
                const isOwnMessage = message.userId === user.id;
                const isAdmin = message.userType === 'admin';
                return <div key={message.id} className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] ${isAdmin ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50' : isOwnMessage ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800'} rounded-lg p-4`}>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-sm font-semibold ${isAdmin ? 'text-blue-900 dark:text-blue-100' : isOwnMessage ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                              {message.userName}
                            </span>
                            {isAdmin && <Badge variant="default" className="bg-blue-600 text-white text-xs">
                                Support Team
                              </Badge>}
                          </div>
                          <p className={`text-sm ${isAdmin ? 'text-blue-800 dark:text-blue-200' : isOwnMessage ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                            {message.message}
                          </p>
                          <p className={`text-xs mt-2 ${isAdmin ? 'text-blue-600 dark:text-blue-400' : isOwnMessage ? 'text-indigo-200' : 'text-gray-500 dark:text-gray-500'}`}>
                            {new Date(message.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>;
              })}
              </div>

              {/* Message Input */}
              {canMessage && <div className="flex gap-2">
                  <input type="text" value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSendMessage()} placeholder="Type your message..." className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>}

              {!canMessage && <div className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
                  This dispute is {dispute.status}. No further messages can be
                  added.
                </div>}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Timeline */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Status Timeline
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Dispute Filed
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(dispute.filedAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                {dispute.status === 'under_review' && <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-blue-500 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        Under Review
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Being reviewed by support team
                      </p>
                    </div>
                  </div>}

                {dispute.resolvedAt && <div className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {dispute.status === 'resolved' ? 'Resolved' : 'Closed'}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(dispute.resolvedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>}
              </div>
            </Card>

            {/* Show Details */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Show Details
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Venue</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {dispute.showDetails.venue}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Headliner</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {dispute.showDetails.headliner}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Date</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {new Date(dispute.showDetails.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Card>

            {/* Help */}
            <Card className="p-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/50">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Need Help?
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                Our support team is here to help mediate and find a fair
                resolution.
              </p>
              <Button variant="outline" size="sm" fullWidth>
                Contact Support
              </Button>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}