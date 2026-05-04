import React, { useState, createElement, Component } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Music, Settings, FileText, Plus, GripVertical, Trash2, Download, Calendar as CalendarIcon, Star, AlertTriangle, DollarSign } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { ReviewModal } from '../components/ReviewModal';
import { DisputeModal } from '../components/DisputeModal';
import { ContractViewer } from '../components/ContractViewer';
import { EscrowStatusCard } from '../components/EscrowStatusCard';
import { CancellationPolicyModal } from '../components/CancellationPolicyModal';
import { mockShows, mockSetlists, SetlistSong } from '../data/mockShows';
import { mockUsers } from '../data/mockUsers';
import { useAuth } from '../hooks/useAuth';
import { useReviews } from '../hooks/useReviews';
import { useDisputes } from '../hooks/useDisputes';
import { useContracts } from '../hooks/useContracts';
import { usePayments } from '../hooks/usePayments';
import { WalletPass } from '../components/WalletPass';
import { VoiceMemoRecorder } from '../components/VoiceMemoRecorder';
export function ShowDetailPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const {
    user
  } = useAuth();
  const {
    canReview,
    submitReview
  } = useReviews();
  const {
    fileDispute
  } = useDisputes();
  const {
    getContractForShow,
    signContract
  } = useContracts();
  const {
    getPaymentsForShow
  } = usePayments();
  const show = mockShows.find(s => s.id === id);
  const contract = show ? getContractForShow(show.id) : undefined;
  const payments = show ? getPaymentsForShow(show.id) : [];
  const [setlist, setSetlist] = useState(mockSetlists.find(s => s.showId === id));
  const [isEditingSetlist, setIsEditingSetlist] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isDisputeModalOpen, setIsDisputeModalOpen] = useState(false);
  const [isCancellationModalOpen, setIsCancellationModalOpen] = useState(false);
  const [newSong, setNewSong] = useState({
    title: '',
    duration: 3,
    notes: ''
  });
  if (!show) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Show not found
            </h2>
            <Link to="/dashboard">
              <Button>Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>;
  }
  // Determine if user can leave a review
  const isShowCompleted = show.status === 'completed';
  const isArtist = user?.type === 'artist' && user.id === show.artistId;
  const isPromoter = user?.type === 'promoter' && user.id === show.promoterId;
  const userCanReview = isShowCompleted && user && (isArtist || isPromoter) && canReview(show.id, user.id);
  // Get the other party's info for review/dispute
  const revieweeId = isArtist ? show.promoterId : show.artistId;
  const revieweeUser = mockUsers.find(u => u.id === revieweeId);
  const revieweeName = isArtist ? revieweeUser?.name || 'Promoter' : revieweeUser?.bandName || revieweeUser?.name || 'Artist';
  const revieweeType = isArtist ? 'promoter' : 'artist';
  const handleReviewSubmit = (reviewData: any) => {
    if (!user || !revieweeId) return;
    submitReview({
      showId: show.id,
      reviewerId: user.id,
      reviewerName: user.type === 'artist' ? user.bandName || user.name : user.name,
      reviewerType: user.type,
      revieweeId,
      revieweeName,
      revieweeType,
      ...reviewData,
      verified: true
    });
    setIsReviewModalOpen(false);
  };
  const handleDisputeSubmit = (disputeData: any) => {
    fileDispute(disputeData);
    setIsDisputeModalOpen(false);
  };
  const handleContractSign = (contractId: string) => {
    if (!user) return;
    const userName = user.type === 'artist' ? user.bandName || user.name : user.name;
    signContract(contractId, user.id, userName);
  };
  const handleCancellation = (isForceMajeure: boolean) => {
    console.log('Cancelling show', {
      isForceMajeure
    });
    // In real app, would process cancellation and refunds here
  };
  // Get payment totals
  const depositPayment = payments.find(p => p.type === 'deposit');
  const finalPayment = payments.find(p => p.type === 'final_payment');
  const escrowPayment = payments.find(p => p.escrowStatus === 'held');
  const addSong = () => {
    if (!newSong.title) return;
    const song: SetlistSong = {
      id: `song-${Date.now()}`,
      title: newSong.title,
      duration: newSong.duration,
      notes: newSong.notes || undefined
    };
    if (setlist) {
      setSetlist({
        ...setlist,
        songs: [...setlist.songs, song],
        totalDuration: setlist.totalDuration + song.duration
      });
    } else {
      setSetlist({
        id: `set-${Date.now()}`,
        showId: show.id,
        songs: [song],
        totalDuration: song.duration
      });
    }
    setNewSong({
      title: '',
      duration: 3,
      notes: ''
    });
  };
  const removeSong = (songId: string) => {
    if (!setlist) return;
    const song = setlist.songs.find(s => s.id === songId);
    if (!song) return;
    setSetlist({
      ...setlist,
      songs: setlist.songs.filter(s => s.id !== songId),
      totalDuration: setlist.totalDuration - song.duration
    });
  };
  const exportSetlist = () => {
    if (!setlist) return;
    const content = `SETLIST - ${show.venue} - ${show.date}\n\n` + setlist.songs.map((song, i) => `${i + 1}. ${song.title} (${song.duration} min)${song.notes ? ` - ${song.notes}` : ''}`).join('\n') + `\n\nTotal Duration: ${setlist.totalDuration} minutes`;
    const blob = new Blob([content], {
      type: 'text/plain'
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `setlist-${show.venue.replace(/\s+/g, '-')}.txt`;
    link.click();
  };
  const addToGoogleCalendar = () => {
    const startDate = new Date(`${show.date}T${show.setTime}`);
    const endDate = new Date(startDate.getTime() + show.setLength * 60000);
    const formatGoogleDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    const details = `Load-in: ${show.loadInTime}%0ASoundcheck: ${show.soundCheckTime}%0ASet time: ${show.setTime}%0ASet length: ${show.setLength} min`;
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Opening+for+${encodeURIComponent(show.headliner)}+at+${encodeURIComponent(show.venue)}&dates=${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}&details=${details}&location=${encodeURIComponent(show.venue + ', ' + show.location)}`;
    window.open(url, '_blank');
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        {/* Review Prompt Banner */}
        {userCanReview && revieweeUser && <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border border-yellow-200 dark:border-yellow-900/50 rounded-xl p-6 mb-6 animate-in slide-in-from-top duration-500">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    How was your experience?
                  </h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  Share your experience working with {revieweeName}. Your review
                  helps build trust in the community.
                </p>
                <Button onClick={() => setIsReviewModalOpen(true)}>
                  <Star className="w-4 h-4 mr-2" />
                  Write a Review
                </Button>
              </div>
            </div>
          </div>}

        {/* Show Header */}
        <div className="bg-indigo-600 dark:bg-indigo-700 rounded-2xl p-8 text-white mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <Badge className="mb-3" variant={show.status === 'confirmed' ? 'success' : show.status === 'completed' ? 'default' : 'secondary'}>
                {show.status}
              </Badge>
              <h1 className="text-3xl font-bold mb-2">
                Opening for {show.headliner}
              </h1>
              <div className="flex flex-col gap-2 text-indigo-100">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {show.venue} • {show.location}
                </div>
                <div className="flex items-center">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  {new Date(show.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Button onClick={addToGoogleCalendar} variant="white">
                <CalendarIcon className="w-4 h-4 mr-2" />
                Add to Calendar
              </Button>
              {show.compensation === 'paid' && <div className="text-right">
                  <div className="text-sm text-indigo-200">Compensation</div>
                  <div className="text-2xl font-bold">{show.amount}</div>
                </div>}
              {/* Action Buttons */}
              <div className="flex gap-2">
                {isShowCompleted && user && (isArtist || isPromoter) && revieweeUser && <Button variant="outline" className="border-white/30 text-white hover:bg-white/10" onClick={() => setIsDisputeModalOpen(true)}>
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      File Dispute
                    </Button>}
                {!isShowCompleted && user && (isArtist || isPromoter) && <Button variant="outline" className="border-white/30 text-white hover:bg-white/10" onClick={() => setIsCancellationModalOpen(true)}>
                    Cancel Show
                  </Button>}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contract Section */}
            {contract && user && <ContractViewer contract={contract} onSign={handleContractSign} showSignButton={true} />}

            {/* Payment Information */}
            {payments.length > 0 && <Card className="p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Payment Information
                </h2>
                <div className="space-y-4">
                  {depositPayment && <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          Deposit (25%)
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {depositPayment.status === 'completed' ? 'Paid' : 'Pending'}
                        </p>
                      </div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        ${depositPayment.amount.toFixed(2)}
                      </p>
                    </div>}
                  {finalPayment && <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          Final Payment (75%)
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {finalPayment.status === 'completed' ? 'Paid' : 'After show completion'}
                        </p>
                      </div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        ${finalPayment.amount.toFixed(2)}
                      </p>
                    </div>}
                  <Link to="/payments">
                    <Button variant="outline" size="sm" fullWidth>
                      View Payment History
                    </Button>
                  </Link>
                </div>
              </Card>}

            {/* Escrow Status */}
            {escrowPayment && <EscrowStatusCard payment={escrowPayment} />}

            {/* Schedule */}
            <Card className="p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                Schedule
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">
                    Load-in
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {show.loadInTime}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">
                    Soundcheck
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {show.soundCheckTime}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">
                    Doors
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {show.doorsTime}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 dark:text-gray-400">
                    Your Set
                  </span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    {show.setTime} ({show.setLength} min)
                  </span>
                </div>
              </div>
            </Card>

            {/* Technical Requirements */}
            <Card className="p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                Technical Requirements
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Backline
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {show.technicalRequirements.backline.map((item, i) => <Badge key={i} variant="outline">
                        {item}
                      </Badge>)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Inputs
                    </h3>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {show.technicalRequirements.inputs}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Monitors
                    </h3>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {show.technicalRequirements.monitors}
                    </p>
                  </div>
                </div>
                {show.technicalRequirements.specialRequests && <div>
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Special Requests
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {show.technicalRequirements.specialRequests}
                    </p>
                  </div>}
              </div>
            </Card>

            {/* Notes */}
            {show.notes && <Card className="p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Notes
                </h2>
                <p className="text-gray-600 dark:text-gray-400">{show.notes}</p>
              </Card>}

            {/* Voice Memos Section */}
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Show Notes
              </h2>
              <VoiceMemoRecorder contextId={show.id} contextType="show" />
            </div>
          </div>

          {/* Setlist Builder - Sidebar */}
          <div className="space-y-6">
            {/* Digital Pass Section */}
            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Digital Pass
              </h3>
              <WalletPass show={{
              id: show.id,
              title: show.title,
              venue: show.venue.name,
              date: show.date,
              time: show.time,
              address: show.venue.address
            }} user={{
              id: user?.id || 'guest',
              name: user?.name || 'Guest User'
            }} />
            </div>

            {/* Setlist Builder - Sidebar */}
            <Card className="p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
                  <Music className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Setlist
                </h2>
                {setlist && setlist.songs.length > 0 && <Button variant="ghost" size="sm" onClick={exportSetlist}>
                    <Download className="w-4 h-4" />
                  </Button>}
              </div>

              {setlist && setlist.songs.length > 0 && <div className="mb-4 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Total Duration
                  </div>
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    {setlist.totalDuration} min
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {show.setLength - setlist.totalDuration > 0 ? `${show.setLength - setlist.totalDuration} min remaining` : setlist.totalDuration > show.setLength ? `${setlist.totalDuration - show.setLength} min over` : 'Perfect fit!'}
                  </div>
                </div>}

              {/* Song List */}
              <div className="space-y-2 mb-4">
                {setlist?.songs.map((song, index) => <div key={song.id} className="flex items-start gap-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg group">
                    <GripVertical className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 dark:text-white truncate">
                            {index + 1}. {song.title}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {song.duration} min
                          </div>
                          {song.notes && <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {song.notes}
                            </div>}
                        </div>
                        <button onClick={() => removeSong(song.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>)}
              </div>

              {/* Add Song Form */}
              {isEditingSetlist ? <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <Input placeholder="Song title" value={newSong.title} onChange={e => setNewSong({
                ...newSong,
                title: e.target.value
              })} />
                  <Input type="number" placeholder="Duration (min)" value={newSong.duration} onChange={e => setNewSong({
                ...newSong,
                duration: parseInt(e.target.value) || 3
              })} />
                  <Input placeholder="Notes (optional)" value={newSong.notes} onChange={e => setNewSong({
                ...newSong,
                notes: e.target.value
              })} />
                  <div className="flex gap-2">
                    <Button onClick={addSong} fullWidth>
                      Add Song
                    </Button>
                    <Button variant="ghost" onClick={() => {
                  setIsEditingSetlist(false);
                  setNewSong({
                    title: '',
                    duration: 3,
                    notes: ''
                  });
                }}>
                      Cancel
                    </Button>
                  </div>
                </div> : <Button variant="outline" fullWidth onClick={() => setIsEditingSetlist(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Song
                </Button>}
            </Card>
          </div>
        </div>
      </main>

      <Footer />

      {/* Review Modal */}
      {userCanReview && revieweeUser && <ReviewModal isOpen={isReviewModalOpen} onClose={() => setIsReviewModalOpen(false)} show={show} revieweeId={revieweeId!} revieweeName={revieweeName} revieweeType={revieweeType as 'artist' | 'promoter'} onSubmit={handleReviewSubmit} />}

      {/* Dispute Modal */}
      {isShowCompleted && user && (isArtist || isPromoter) && revieweeUser && <DisputeModal isOpen={isDisputeModalOpen} onClose={() => setIsDisputeModalOpen(false)} show={show} againstUserId={revieweeId!} againstUserName={revieweeName} againstUserType={revieweeType as 'artist' | 'promoter'} onSubmit={handleDisputeSubmit} />}

      {/* Cancellation Policy Modal */}
      {contract && <CancellationPolicyModal isOpen={isCancellationModalOpen} onClose={() => setIsCancellationModalOpen(false)} showDate={show.date} totalAmount={contract.terms.totalAmount || 0} onConfirmCancellation={handleCancellation} />}
    </div>;
}