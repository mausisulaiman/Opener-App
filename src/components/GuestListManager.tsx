import React, { useState, createElement } from 'react';
import { Plus, Trash2, CheckCircle, Clock, Users, Download, Send } from 'lucide-react';
import { GuestList, GuestEntry } from '../data/mockGuestLists';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
interface GuestListManagerProps {
  guestList: GuestList;
  onAddGuest: (guest: Omit<GuestEntry, 'id' | 'checkedIn'>) => void;
  onRemoveGuest: (guestId: string) => void;
  onUpdateGuest: (guestId: string, updates: Partial<GuestEntry>) => void;
  onCheckIn: (guestId: string) => void;
  onSubmit: () => void;
  readOnly?: boolean;
}
export function GuestListManager({
  guestList,
  onAddGuest,
  onRemoveGuest,
  onUpdateGuest,
  onCheckIn,
  onSubmit,
  readOnly = false
}: GuestListManagerProps) {
  const [isAddingGuest, setIsAddingGuest] = useState(false);
  const [newGuest, setNewGuest] = useState({
    name: '',
    email: '',
    phone: '',
    plusOnes: 0,
    notes: ''
  });
  const totalGuests = guestList.guests.reduce((sum, g) => sum + 1 + g.plusOnes, 0);
  const checkedInCount = guestList.guests.filter(g => g.checkedIn).length;
  const remainingSpots = guestList.maxGuests - guestList.guests.length;
  const handleAddGuest = () => {
    if (!newGuest.name.trim()) return;
    onAddGuest({
      name: newGuest.name,
      email: newGuest.email || undefined,
      phone: newGuest.phone || undefined,
      plusOnes: newGuest.plusOnes,
      notes: newGuest.notes || undefined
    });
    setNewGuest({
      name: '',
      email: '',
      phone: '',
      plusOnes: 0,
      notes: ''
    });
    setIsAddingGuest(false);
  };
  const handleExport = () => {
    const content = `GUEST LIST - ${guestList.artistName}\n\n` + guestList.guests.map((guest, i) => `${i + 1}. ${guest.name}${guest.plusOnes > 0 ? ` +${guest.plusOnes}` : ''}\n` + `   ${guest.email || 'No email'}\n` + `   ${guest.phone || 'No phone'}\n` + `   ${guest.checkedIn ? '✓ Checked in' : '○ Not checked in'}\n`).join('\n') + `\nTotal: ${totalGuests} guests`;
    const blob = new Blob([content], {
      type: 'text/plain'
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `guest-list-${guestList.showId}.txt`;
    link.click();
  };
  const getStatusBadge = () => {
    switch (guestList.status) {
      case 'draft':
        return <Badge variant="outline">Draft</Badge>;
      case 'submitted':
        return <Badge variant="default" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            Submitted
          </Badge>;
      case 'approved':
        return <Badge variant="success">Approved</Badge>;
      case 'locked':
        return <Badge variant="default" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
            Locked
          </Badge>;
    }
  };
  const canEdit = !readOnly && (guestList.status === 'draft' || guestList.status === 'submitted');
  const canCheckIn = guestList.status === 'approved' || guestList.status === 'locked';
  return <div className="space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Guest List
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Deadline: {new Date(guestList.deadline).toLocaleDateString()}
            </p>
          </div>
          {getStatusBadge()}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Total Guests
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {totalGuests}
            </p>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Checked In
            </p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {checkedInCount}
            </p>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Spots Left
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {remainingSpots}
            </p>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Max +1s
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {guestList.maxPlusOnes}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          {canEdit && guestList.status === 'draft' && <Button onClick={onSubmit}>
              <Send className="w-4 h-4 mr-2" />
              Submit Guest List
            </Button>}
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </Card>

      {/* Guest List */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Guests ({guestList.guests.length})
          </h3>
          {canEdit && remainingSpots > 0 && <Button size="sm" onClick={() => setIsAddingGuest(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Guest
            </Button>}
        </div>

        {/* Add Guest Form */}
        {isAddingGuest && <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg space-y-3">
            <Input placeholder="Guest Name *" value={newGuest.name} onChange={e => setNewGuest({
          ...newGuest,
          name: e.target.value
        })} />
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Email" type="email" value={newGuest.email} onChange={e => setNewGuest({
            ...newGuest,
            email: e.target.value
          })} />
              <Input placeholder="Phone" type="tel" value={newGuest.phone} onChange={e => setNewGuest({
            ...newGuest,
            phone: e.target.value
          })} />
            </div>
            <Input placeholder="Plus Ones" type="number" min="0" max={guestList.maxPlusOnes} value={newGuest.plusOnes} onChange={e => setNewGuest({
          ...newGuest,
          plusOnes: parseInt(e.target.value) || 0
        })} />
            <Input placeholder="Notes (optional)" value={newGuest.notes} onChange={e => setNewGuest({
          ...newGuest,
          notes: e.target.value
        })} />
            <div className="flex gap-2">
              <Button onClick={handleAddGuest} fullWidth>
                Add Guest
              </Button>
              <Button variant="ghost" onClick={() => setIsAddingGuest(false)} fullWidth>
                Cancel
              </Button>
            </div>
          </div>}

        {/* Guest Entries */}
        <div className="space-y-2">
          {guestList.guests.length === 0 ? <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No guests added yet</p>
            </div> : guestList.guests.map(guest => <div key={guest.id} className={`p-4 rounded-lg border transition-colors ${guest.checkedIn ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/50' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {guest.checkedIn ? <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" /> : <Clock className="w-5 h-5 text-gray-400" />}
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {guest.name}
                        {guest.plusOnes > 0 && <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                            +{guest.plusOnes}
                          </span>}
                      </h4>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      {guest.email && <p>{guest.email}</p>}
                      {guest.phone && <p>{guest.phone}</p>}
                      {guest.notes && <p className="text-xs italic">{guest.notes}</p>}
                      {guest.checkedIn && guest.checkedInAt && <p className="text-xs text-green-600 dark:text-green-400">
                          Checked in at{' '}
                          {new Date(guest.checkedInAt).toLocaleTimeString()}
                        </p>}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {canCheckIn && !guest.checkedIn && <Button size="sm" onClick={() => onCheckIn(guest.id)}>
                        Check In
                      </Button>}
                    {canEdit && <button onClick={() => onRemoveGuest(guest.id)} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>}
                  </div>
                </div>
              </div>)}
        </div>
      </Card>
    </div>;
}