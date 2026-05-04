import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Music, MapPin, Star, Zap, DollarSign, Search, Filter } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { useSessionMusicians, SessionMusician } from '../hooks/useSessionMusicians';
import { useAuth } from '../hooks/useAuth';
export function SessionMusiciansPage() {
  const {
    user
  } = useAuth();
  const {
    searchMusicians,
    bookMusician,
    PLATFORM_FEE_RATE
  } = useSessionMusicians();
  const [searchFilters, setSearchFilters] = useState({
    instrument: '',
    genre: '',
    location: ''
  });
  const [selectedMusician, setSelectedMusician] = useState<SessionMusician | null>(null);
  const [bookingDetails, setBookingDetails] = useState({
    date: '',
    duration: 2,
    notes: '',
    location: ''
  });
  const musicians = searchMusicians(searchFilters);
  const handleBooking = async () => {
    if (!selectedMusician || !user) return;
    await bookMusician(selectedMusician.id, user.id, user.name, new Date(bookingDetails.date), bookingDetails.duration, bookingDetails.notes, bookingDetails.location);
    alert('Booking request sent!');
    setSelectedMusician(null);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Music className="w-10 h-10 mr-3 text-indigo-600 dark:text-indigo-400" />
            Session Musicians
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Book professional musicians for your recordings and live shows
          </p>
        </div>

        {/* Search Filters */}
        <Card className="p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-5 h-5 text-gray-400" />
            <h3 className="font-bold text-gray-900 dark:text-white">
              Find Musicians
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input label="Instrument" placeholder="e.g., Drums, Guitar..." value={searchFilters.instrument} onChange={e => setSearchFilters(prev => ({
            ...prev,
            instrument: e.target.value
          }))} />
            <Input label="Genre" placeholder="e.g., Rock, Jazz..." value={searchFilters.genre} onChange={e => setSearchFilters(prev => ({
            ...prev,
            genre: e.target.value
          }))} />
            <Input label="Location" placeholder="e.g., Los Angeles..." value={searchFilters.location} onChange={e => setSearchFilters(prev => ({
            ...prev,
            location: e.target.value
          }))} />
          </div>
        </Card>

        {/* Musicians Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {musicians.map(musician => <Card key={musician.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                    {musician.name}
                    {musician.verified && <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs">
                        Verified
                      </Badge>}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-medium">{musician.rating}</span>
                    <span>({musician.reviewCount} reviews)</span>
                  </div>
                </div>
                <Badge variant={musician.availability === 'available' ? 'success' : 'secondary'} className="text-xs">
                  {musician.availability}
                </Badge>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <Music className="w-4 h-4 mr-2 text-indigo-600 dark:text-indigo-400" />
                  {musician.instrument.join(', ')}
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  {musician.location}
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <DollarSign className="w-4 h-4 mr-2 text-green-600 dark:text-green-400" />
                  ${musician.hourlyRate}/hour
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {musician.bio}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {musician.genres.map(genre => <Badge key={genre} variant="outline" className="text-xs">
                    {genre}
                  </Badge>)}
              </div>

              <Button fullWidth onClick={() => setSelectedMusician(musician)} disabled={musician.availability === 'booked'}>
                Book Musician
              </Button>
            </Card>)}
        </div>

        {/* Booking Modal */}
        {selectedMusician && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <Card className="w-full max-w-2xl p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    Book {selectedMusician.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedMusician.instrument.join(', ')} • $
                    {selectedMusician.hourlyRate}/hour
                  </p>
                </div>
                <button onClick={() => setSelectedMusician(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <Input label="Date & Time" type="datetime-local" value={bookingDetails.date} onChange={e => setBookingDetails(prev => ({
              ...prev,
              date: e.target.value
            }))} required />
                <Input label="Duration (hours)" type="number" min="1" value={bookingDetails.duration.toString()} onChange={e => setBookingDetails(prev => ({
              ...prev,
              duration: parseInt(e.target.value)
            }))} required />
                <Input label="Location" placeholder="Studio address or venue..." value={bookingDetails.location} onChange={e => setBookingDetails(prev => ({
              ...prev,
              location: e.target.value
            }))} />
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Additional Notes
                  </label>
                  <textarea value={bookingDetails.notes} onChange={e => setBookingDetails(prev => ({
                ...prev,
                notes: e.target.value
              }))} placeholder="Project details, specific requirements..." className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 text-sm" rows={3} />
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl mb-6">
                <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                  Cost Breakdown
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Musician Rate ({bookingDetails.duration}h × $
                      {selectedMusician.hourlyRate})
                    </span>
                    <span className="text-gray-900 dark:text-white font-medium">
                      ${selectedMusician.hourlyRate * bookingDetails.duration}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Platform Fee ({(PLATFORM_FEE_RATE * 100).toFixed(1)}%)
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      $
                      {(selectedMusician.hourlyRate * bookingDetails.duration * PLATFORM_FEE_RATE).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700 font-bold">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-indigo-600 dark:text-indigo-400 text-lg">
                      $
                      {(selectedMusician.hourlyRate * bookingDetails.duration * (1 + PLATFORM_FEE_RATE)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setSelectedMusician(null)} fullWidth>
                  Cancel
                </Button>
                <Button onClick={handleBooking} fullWidth>
                  Send Booking Request
                </Button>
              </div>
            </Card>
          </div>}
      </main>

      <Footer />
    </div>;
}