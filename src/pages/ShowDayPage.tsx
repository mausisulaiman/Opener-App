import React, { useState, Component } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, MapPin, Wifi, Clock, AlertCircle, MessageSquare, Send, Package, Music, ClipboardCheck } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ShowDayChecklist } from '../components/ShowDayChecklist';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { mockShows, mockSetlists } from '../data/mockShows';
import { useAuth } from '../hooks/useAuth';
import { useShowLogistics } from '../hooks/useShowLogistics';
// New Components
import { MerchInventoryManager } from '../components/MerchInventoryManager';
import { PostShowSurveyForm } from '../components/PostShowSurveyForm';
import { TechRiderDelivery } from '../components/TechRiderDelivery';
import { SetlistSharing } from '../components/SetlistSharing';
export function ShowDayPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const {
    user
  } = useAuth();
  const {
    getLogisticsForShow,
    updateChecklistItem,
    addStatusUpdate,
    getProgress
  } = useShowLogistics();
  const [activeTab, setActiveTab] = useState<'logistics' | 'merch' | 'setlist'>('logistics');
  const show = mockShows.find(s => s.id === id);
  const logistics = show ? getLogisticsForShow(show.id) : undefined;
  const setlist = mockSetlists.find(s => s.showId === id);
  const [newUpdate, setNewUpdate] = useState('');
  if (!show || !logistics) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Show information not found
            </h2>
            <Link to="/dashboard">
              <Button>Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>;
  }
  const progress = getProgress(logistics);
  const isShowDay = new Date(show.date).toDateString() === new Date().toDateString();
  const isCompleted = show.status === 'completed';
  const handleAddUpdate = () => {
    if (!newUpdate.trim() || !user) return;
    const userName = user.type === 'artist' ? user.bandName || user.name : user.name;
    addStatusUpdate(logistics.id, newUpdate, userName);
    setNewUpdate('');
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Link to={`/show/${id}`} className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Show Details
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Show Day Excellence
            </h1>
            {isShowDay && <Badge variant="default" className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                TODAY
              </Badge>}
            {isCompleted && <Badge variant="success">Completed</Badge>}
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            {show.venue} • {new Date(show.date).toLocaleDateString()}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-6 overflow-x-auto">
          <button onClick={() => setActiveTab('logistics')} className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'logistics' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}>
            <ClipboardCheck className="w-4 h-4 mr-2" />
            Logistics
          </button>
          <button onClick={() => setActiveTab('merch')} className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'merch' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}>
            <Package className="w-4 h-4 mr-2" />
            Merch Inventory
          </button>
          <button onClick={() => setActiveTab('setlist')} className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'setlist' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}>
            <Music className="w-4 h-4 mr-2" />
            Setlist Sharing
          </button>
        </div>

        {/* Progress Banner (Only on Logistics Tab) */}
        {activeTab === 'logistics' && isShowDay && <div className="mb-6 p-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-white">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-bold">Show Day Progress</h2>
              <span className="text-2xl font-bold">{progress.percentage}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all duration-500" style={{
            width: `${progress.percentage}%`
          }} />
            </div>
            <p className="text-sm text-indigo-100 mt-2">
              {progress.completed} of {progress.total} tasks complete
            </p>
          </div>}

        {/* Post-Show Survey (Shows when completed) */}
        {isCompleted && user && <div className="mb-8 animate-in slide-in-from-top">
            <PostShowSurveyForm showId={show.id} userId={user.id} userType={user.type} />
          </div>}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* LOGISTICS TAB CONTENT */}
            {activeTab === 'logistics' && <>
                {/* Tech Rider Delivery */}
                <TechRiderDelivery showId={show.id} techRiderId="tr1" // Using mock ID
            logistics={logistics} />

                {/* Timeline */}
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                    Today's Timeline
                  </h3>
                  <div className="space-y-4">
                    <TimelineItem time={logistics.timeline.loadIn} label="Load In" isPast={isPastTime(logistics.timeline.loadIn)} />
                    <TimelineItem time={logistics.timeline.soundCheck} label="Sound Check" isPast={isPastTime(logistics.timeline.soundCheck)} />
                    <TimelineItem time={logistics.timeline.doors} label="Doors Open" isPast={isPastTime(logistics.timeline.doors)} />
                    <TimelineItem time={logistics.timeline.setTime} label="Your Set" isPast={isPastTime(logistics.timeline.setTime)} highlight />
                    {logistics.timeline.curfew && <TimelineItem time={logistics.timeline.curfew} label="Curfew" isPast={isPastTime(logistics.timeline.curfew)} />}
                  </div>
                </Card>

                {/* Checklist */}
                <ShowDayChecklist logistics={logistics} onToggleItem={(itemId, completed) => updateChecklistItem(logistics.id, itemId, completed)} />

                {/* Status Updates */}
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                    Status Updates
                  </h3>

                  {/* Add Update */}
                  <div className="mb-4 flex gap-2">
                    <input type="text" value={newUpdate} onChange={e => setNewUpdate(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleAddUpdate()} placeholder="Post a status update..." className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    <Button onClick={handleAddUpdate} disabled={!newUpdate.trim()}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Updates List */}
                  <div className="space-y-3">
                    {logistics.statusUpdates.length === 0 ? <p className="text-center text-gray-500 dark:text-gray-400 py-4">
                        No updates yet
                      </p> : logistics.statusUpdates.slice().reverse().map(update => <div key={update.id} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <span className="text-sm font-medium text-gray-900 dark:text-white">
                                {update.author}
                              </span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {new Date(update.timestamp).toLocaleTimeString()}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              {update.message}
                            </p>
                          </div>)}
                  </div>
                </Card>
              </>}

            {/* MERCH TAB CONTENT */}
            {activeTab === 'merch' && user && <MerchInventoryManager showId={show.id} artistId={user.id} />}

            {/* SETLIST TAB CONTENT */}
            {activeTab === 'setlist' && setlist && <div className="space-y-6">
                <SetlistSharing setlist={setlist} />

                <Card className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Current Setlist
                  </h3>
                  <div className="space-y-2">
                    {setlist.songs.map((song, index) => <div key={song.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 flex items-center justify-center bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-bold">
                            {index + 1}
                          </span>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {song.title}
                            </p>
                            {song.notes && <p className="text-xs text-gray-500 dark:text-gray-400">
                                {song.notes}
                              </p>}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {song.duration} min
                        </span>
                      </div>)}
                    <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between font-bold text-gray-900 dark:text-white">
                      <span>Total Duration</span>
                      <span>{setlist.totalDuration} min</span>
                    </div>
                  </div>
                </Card>
              </div>}
          </div>

          {/* Sidebar (Always Visible) */}
          <div className="space-y-6">
            {/* Special Instructions */}
            {logistics.specialInstructions && <Card className="p-6 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-900/50">
                <div className="flex items-start gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Important Info
                  </h3>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {logistics.specialInstructions}
                </p>
              </Card>}

            {/* Contacts */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Key Contacts
              </h3>
              <div className="space-y-4">
                <ContactCard contact={logistics.contacts.venueManager} />
                <ContactCard contact={logistics.contacts.soundEngineer} />
                <ContactCard contact={logistics.contacts.stageManager} />
                <ContactCard contact={logistics.contacts.promoter} />
              </div>
            </Card>

            {/* Venue Access */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                Venue Access
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 mb-1">
                    Load-In
                  </p>
                  <p className="text-gray-900 dark:text-white">
                    {logistics.venueAccess.loadInEntrance}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400 mb-1">
                    Parking
                  </p>
                  <p className="text-gray-900 dark:text-white">
                    {logistics.venueAccess.parkingInfo}
                  </p>
                </div>
                {logistics.venueAccess.wifiNetwork && <div>
                    <p className="text-gray-500 dark:text-gray-400 mb-1 flex items-center">
                      <Wifi className="w-4 h-4 mr-1" />
                      WiFi
                    </p>
                    <p className="text-gray-900 dark:text-white font-mono text-xs">
                      {logistics.venueAccess.wifiNetwork}
                    </p>
                    {logistics.venueAccess.wifiPassword && <p className="text-gray-600 dark:text-gray-400 font-mono text-xs">
                        Password: {logistics.venueAccess.wifiPassword}
                      </p>}
                  </div>}
                {logistics.venueAccess.greenRoomLocation && <div>
                    <p className="text-gray-500 dark:text-gray-400 mb-1">
                      Green Room
                    </p>
                    <p className="text-gray-900 dark:text-white">
                      {logistics.venueAccess.greenRoomLocation}
                    </p>
                  </div>}
              </div>
            </Card>

            {/* Emergency Contact */}
            <Card className="p-6 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/50">
              <h3 className="font-bold text-red-900 dark:text-red-100 mb-2">
                Emergency Contact
              </h3>
              <ContactCard contact={logistics.contacts.emergencyContact} compact />
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}
function TimelineItem({
  time,
  label,
  isPast,
  highlight = false
}: {
  time: string;
  label: string;
  isPast: boolean;
  highlight?: boolean;
}) {
  return <div className="flex items-center gap-4">
      <div className={`w-16 text-right font-bold ${highlight ? 'text-indigo-600 dark:text-indigo-400' : isPast ? 'text-gray-400 dark:text-gray-600' : 'text-gray-900 dark:text-white'}`}>
        {time}
      </div>
      <div className={`w-3 h-3 rounded-full ${highlight ? 'bg-indigo-600 dark:bg-indigo-400' : isPast ? 'bg-gray-300 dark:bg-gray-700' : 'bg-gray-900 dark:bg-white'}`} />
      <div className={`flex-1 ${highlight ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : isPast ? 'text-gray-400 dark:text-gray-600' : 'text-gray-900 dark:text-white'}`}>
        {label}
      </div>
    </div>;
}
function ContactCard({
  contact,
  compact = false
}: {
  contact: {
    name: string;
    role: string;
    phone: string;
    email?: string;
    available?: string;
  };
  compact?: boolean;
}) {
  return <div className={compact ? 'space-y-1' : 'p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg'}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-medium text-gray-900 dark:text-white">
            {contact.name}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {contact.role}
          </p>
        </div>
      </div>
      <div className="mt-2 space-y-1">
        <a href={`tel:${contact.phone}`} className="flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
          <Phone className="w-4 h-4" />
          {contact.phone}
        </a>
        {contact.email && <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
            <Mail className="w-4 h-4" />
            {contact.email}
          </a>}
        {contact.available && !compact && <p className="text-xs text-gray-500 dark:text-gray-400">
            Available: {contact.available}
          </p>}
      </div>
    </div>;
}
function isPastTime(time: string): boolean {
  const now = new Date();
  const [hours, minutes] = time.split(':').map(Number);
  const timeToday = new Date();
  timeToday.setHours(hours, minutes, 0, 0);
  return now > timeToday;
}