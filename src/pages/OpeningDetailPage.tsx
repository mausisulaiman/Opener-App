import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Music, User, Mail, ArrowLeft, Share2, Send, Bookmark, Check, Sparkles, Zap } from 'lucide-react';
import { Header } from '../components/Header';
import { ShareModal } from '../components/ShareModal';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { TransactionFeeTooltip } from '../components/TransactionFeeTooltip';
import { mockOpenings } from '../data/mockOpenings';
import { useAuth } from '../hooks/useAuth';
import { useFavorites } from '../hooks/useFavorites';
import { Footer } from '../components/Footer';
import { calculateArtistTransactionFee } from '../utils/transactionFees';
import { ApplicationCreditsModal } from '../components/ApplicationCreditsModal';
import { useApplicationCredits } from '../hooks/useApplicationCredits';
import { useSubscription } from '../hooks/useSubscription';
import { MatchScoreBreakdown } from '../components/MatchScoreBreakdown';
import { PricingSuggestionCard } from '../components/PricingSuggestionCard';
import { SimilarOpeningsSection } from '../components/SimilarOpeningsSection';
import { useSmartMatching } from '../hooks/useSmartMatching';
export function OpeningDetailPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const opening = mockOpenings.find(o => o.id === id);
  const {
    user
  } = useAuth();
  const {
    currentTier
  } = useSubscription();
  const {
    getTotalAvailableCredits
  } = useApplicationCredits();
  const {
    isOpeningSaved,
    toggleSaveOpening
  } = useFavorites();
  const navigate = useNavigate();
  const isSaved = opening ? isOpeningSaved(opening.id) : false;
  const [isApplying, setIsApplying] = useState(false);
  const [applicationSent, setApplicationSent] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCreditsModal, setShowCreditsModal] = useState(false);
  const {
    calculateMatchScore,
    suggestPricing,
    findSimilarOpenings
  } = useSmartMatching();
  // Calculate smart matching features
  const matchScore = user?.type === 'artist' && opening ? calculateMatchScore(user, opening) : null;
  const pricingSuggestion = user?.type === 'artist' && opening ? suggestPricing(user, opening) : null;
  const similarOpenings = opening ? findSimilarOpenings(opening.id, mockOpenings) : [];
  // Determine if this is a "premium opportunity" (paid gigs over $200)
  const isPremiumOpportunity = opening?.compensation === 'paid' && opening?.amount && parseFloat(opening.amount.replace(/[^0-9.]/g, '')) >= 200;
  const availableCredits = user ? getTotalAvailableCredits(user.id) : 0;
  const canApplyWithCredits = availableCredits > 0;
  const needsUpgrade = user?.type === 'artist' && currentTier === 'bronze' && isPremiumOpportunity && !canApplyWithCredits;
  if (!opening) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Opening not found
          </h2>
          <Link to="/browse">
            <Button>Back to Browse</Button>
          </Link>
        </div>
      </div>;
  }
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationSent(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex items-center justify-between mb-6">
          <Link to="/browse" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Browse
          </Link>
          <Button variant="outline" size="sm" onClick={() => setShowShareModal(true)} className="flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            Share
          </Button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-modern border border-gray-200/60 dark:border-gray-700/60 overflow-hidden">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm font-medium backdrop-blur-sm">
                      Opening Opportunity
                    </div>
                    {user?.type === 'artist' && <button onClick={() => opening && toggleSaveOpening(opening.id)} className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm transition-all duration-200 ${isSaved ? 'bg-white text-indigo-600 shadow-lg' : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'}`}>
                        {isSaved ? <>
                            <Bookmark className="w-3.5 h-3.5 mr-1.5 fill-current" />
                            Saved
                          </> : <>
                            <Bookmark className="w-3.5 h-3.5 mr-1.5" />
                            Save Opening
                          </>}
                      </button>}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">
                    Opening for {opening.headliner}
                  </h1>
                  <div className="flex items-center text-indigo-100 text-lg">
                    <MapPin className="w-5 h-5 mr-2" />
                    {opening.venue} • {opening.location}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Button fullWidth size="lg" onClick={() => handleOpenModal('epk')} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
                    {cta}
                    <Sparkles className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="md:col-span-2 space-y-8">
                <section>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Music className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                    Event Details
                  </h2>
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 space-y-4">
                    <div className="flex items-start">
                      <Calendar className="w-5 h-5 text-gray-400 dark:text-gray-500 mr-3 mt-0.5" />
                      <div>
                        <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                          Date
                        </span>
                        <span className="block text-gray-900 dark:text-white font-medium">
                          {formatDate(opening.date)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Music className="w-5 h-5 text-gray-400 dark:text-gray-500 mr-3 mt-0.5" />
                      <div>
                        <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                          Genres
                        </span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {opening.genre.map(g => <Badge key={g} variant="outline">
                              {g}
                            </Badge>)}
                        </div>
                      </div>
                    </div>

                    {/* Payment Breakdown */}
                    {opening.compensation === 'paid' && opening.amount && (() => {
                    const amountNum = parseFloat(opening.amount.replace(/[^0-9.]/g, ''));
                    const feeInfo = calculateArtistTransactionFee(amountNum, new Date(opening.date));
                    return <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                            <span className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
                              Payment Breakdown
                            </span>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">
                                  Guarantee
                                </span>
                                <span className="text-gray-900 dark:text-white font-medium">
                                  ${feeInfo.baseAmount.toFixed(2)}
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <div className="flex items-center gap-1">
                                  <span className={feeInfo.isWaived ? 'text-green-600 dark:text-green-400 line-through' : 'text-gray-600 dark:text-gray-400'}>
                                    Platform Fee ({feeInfo.percentage}%)
                                  </span>
                                  <TransactionFeeTooltip feePercentage={feeInfo.percentage} isWaived={feeInfo.isWaived} waivedReason={feeInfo.waivedReason} />
                                </div>
                                <span className={feeInfo.isWaived ? 'text-green-600 dark:text-green-400 line-through' : 'text-gray-900 dark:text-white'}>
                                  -${feeInfo.amount.toFixed(2)}
                                </span>
                              </div>
                              {feeInfo.isWaived && <div className="flex justify-between items-center p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                  <span className="text-green-700 dark:text-green-300 font-medium text-xs">
                                    🎉 {feeInfo.waivedReason}
                                  </span>
                                  <span className="text-green-700 dark:text-green-300 font-bold">
                                    +${feeInfo.amount.toFixed(2)}
                                  </span>
                                </div>}
                              <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700 font-bold">
                                <span className="text-gray-900 dark:text-white">
                                  You Receive
                                </span>
                                <span className="text-green-600 dark:text-green-400 text-lg">
                                  ${feeInfo.netAmount.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </div>;
                  })()}
                  </div>
                </section>

                <section>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Description
                  </h2>
                  <div className="prose prose-indigo dark:prose-invert text-gray-600 dark:text-gray-300">
                    <p>{opening.description}</p>
                  </div>
                </section>

                {/* Application Form */}
                {isApplying && <section className="mt-8 border-t border-gray-100 dark:border-gray-700 pt-8 animate-fade-in">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      Submit Application
                    </h2>

                    {applicationSent ? <div className="bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/50 rounded-xl p-6 text-center">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Send className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                          Application Sent!
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Good luck! Redirecting to dashboard...
                        </p>
                      </div> : <form onSubmit={handleApply} className="space-y-4">
                        <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl mb-4">
                          <p className="text-sm text-indigo-800 dark:text-indigo-200">
                            Applying as:{' '}
                            <span className="font-bold">
                              {user?.bandName || user?.name}
                            </span>
                          </p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Message to Promoter
                          </label>
                          <textarea required rows={4} className="block w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:text-sm dark:bg-gray-800 dark:text-white transition-all duration-200" placeholder="Tell them why you're a good fit..."></textarea>
                        </div>

                        <Input label="Link to Music / EPK" placeholder="https://soundcloud.com/your-band" required />

                        <div className="flex gap-3 pt-2">
                          <Button type="submit" fullWidth>
                            Send Application
                          </Button>
                          <Button type="button" variant="ghost" onClick={() => setIsApplying(false)}>
                            Cancel
                          </Button>
                        </div>
                      </form>}
                  </section>}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Match Score Breakdown */}
                {matchScore && user?.type === 'artist' && <MatchScoreBreakdown matchScore={matchScore} />}

                {/* Pricing Suggestion */}
                {pricingSuggestion && user?.type === 'artist' && <PricingSuggestionCard suggestion={pricingSuggestion} />}

                <Card className="p-6 bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-900/50">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                    Interested?
                  </h3>

                  {!user ? <>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                        Log in or sign up as an artist to apply for this opening
                        directly.
                      </p>
                      <Link to="/login">
                        <Button fullWidth size="lg" className="mb-3">
                          Log In to Apply
                        </Button>
                      </Link>
                      <Link to="/signup">
                        <Button variant="outline" fullWidth>
                          Create Artist Account
                        </Button>
                      </Link>
                    </> : user.type === 'artist' ? !isApplying ? <>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                          Submit your application directly through Opener.
                        </p>
                        <Button fullWidth size="lg" className="mb-3" onClick={() => setIsApplying(true)}>
                          Apply Now
                        </Button>
                      </> : <p className="text-sm text-gray-600 dark:text-gray-300">
                        Complete the form to submit your application.
                      </p> : <p className="text-sm text-gray-600 dark:text-gray-300">
                      You are logged in as a promoter. Only artists can apply to
                      openings.
                    </p>}
                </Card>

                {/* Similar Openings */}
                {similarOpenings.length > 0 && <SimilarOpeningsSection similarOpenings={similarOpenings} allOpenings={mockOpenings} />}

                <div className="border-t border-gray-100 dark:border-gray-700 pt-6">
                  <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                    Promoter Info
                  </h4>
                  <div className="flex items-center mb-2">
                    <User className="w-4 h-4 text-gray-400 dark:text-gray-500 mr-2" />
                    <span className="text-gray-900 dark:text-white font-medium">
                      {opening.promoterName}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 text-gray-400 dark:text-gray-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-400 text-sm">
                      {opening.promoterContact}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ShareModal isOpen={showShareModal} onClose={() => setShowShareModal(false)} url={`/opening/${opening.id}`} title={`Opening for ${opening.headliner} at ${opening.venue}`} description={`${opening.description.substring(0, 150)}...`} type="opening" />

      <ApplicationCreditsModal isOpen={showCreditsModal} onClose={() => setShowCreditsModal(false)} userId={user?.id || ''} onSuccess={() => window.location.reload()} />

      <Footer />
    </div>;
}