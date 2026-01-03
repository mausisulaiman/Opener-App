import React, { useState } from 'react';
import { Send, Check, CheckCircle, Clock, Eye, Download } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useTechRiderDelivery } from '../hooks/useTechRiderDelivery';
import { ShowLogistics } from '../data/mockLogistics';
interface TechRiderDeliveryProps {
  showId: string;
  techRiderId: string;
  logistics: ShowLogistics;
}
export function TechRiderDelivery({
  showId,
  techRiderId,
  logistics
}: TechRiderDeliveryProps) {
  const {
    getDelivery,
    sendTechRider
  } = useTechRiderDelivery();
  const delivery = getDelivery(showId);
  const [isSending, setIsSending] = useState(false);
  const handleSend = () => {
    setIsSending(true);
    // Simulate network delay
    setTimeout(() => {
      const recipients = [{
        userId: 'venue_mgr',
        name: logistics.contacts.venueManager.name,
        role: logistics.contacts.venueManager.role,
        email: logistics.contacts.venueManager.email || ''
      }, {
        userId: 'sound_eng',
        name: logistics.contacts.soundEngineer.name,
        role: logistics.contacts.soundEngineer.role,
        email: logistics.contacts.soundEngineer.email || ''
      }].filter(r => r.email); // Only include if email exists
      sendTechRider(showId, techRiderId, recipients);
      setIsSending(false);
    }, 1500);
  };
  if (!delivery) {
    return <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
              <Send className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
              Digital Tech Rider
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Send your tech rider directly to venue staff
            </p>
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 mb-4">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
            Recipients:
          </p>
          <ul className="space-y-2">
            <li className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Check className="w-4 h-4 mr-2 text-green-500" />
              {logistics.contacts.venueManager.name} (
              {logistics.contacts.venueManager.role})
            </li>
            <li className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Check className="w-4 h-4 mr-2 text-green-500" />
              {logistics.contacts.soundEngineer.name} (
              {logistics.contacts.soundEngineer.role})
            </li>
          </ul>
        </div>
        <Button onClick={handleSend} disabled={isSending} fullWidth>
          {isSending ? 'Sending...' : 'Send Tech Rider Now'}
        </Button>
      </Card>;
  }
  return <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-600 dark:text-green-400" />
            Tech Rider Sent
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Sent on {new Date(delivery.sentAt).toLocaleDateString()} at{' '}
            {new Date(delivery.sentAt).toLocaleTimeString()}
          </p>
        </div>
        <Badge variant={delivery.status === 'read_by_all' ? 'success' : 'default'} className={delivery.status === 'delivered' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : ''}>
          {delivery.status.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      </div>

      <div className="space-y-4">
        {delivery.sentTo.map(recipient => {
        const receipt = delivery.readReceipts.find(r => r.userId === recipient.userId);
        return <div key={recipient.userId} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {recipient.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {recipient.role}
                </p>
              </div>
              <div className="flex items-center">
                {receipt ? <div className="flex items-center text-green-600 dark:text-green-400 text-sm">
                    <Eye className="w-4 h-4 mr-1" />
                    <span className="text-xs">
                      Read {new Date(receipt.readAt).toLocaleTimeString()}
                    </span>
                  </div> : <div className="flex items-center text-gray-400 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    <span className="text-xs">Delivered</span>
                  </div>}
              </div>
            </div>;
      })}
      </div>

      <div className="mt-6 flex gap-2">
        <Button variant="outline" size="sm" className="flex-1">
          <Send className="w-4 h-4 mr-2" />
          Resend
        </Button>
        <Button variant="outline" size="sm" className="flex-1">
          <Download className="w-4 h-4 mr-2" />
          Download PDF
        </Button>
      </div>
    </Card>;
}