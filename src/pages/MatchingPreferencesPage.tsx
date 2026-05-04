import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Brain, Users, TestTube, Settings } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MatchPreferencesPanel } from '../components/MatchPreferencesPanel';
import { CollaborativeRecsWidget } from '../components/CollaborativeRecsWidget';
import { useMLMatching } from '../hooks/useMLMatching';
import { useAuth } from '../hooks/useAuth';
export function MatchingPreferencesPage() {
  const {
    user
  } = useAuth();
  const {
    preferences,
    collaborativeRecs,
    activeVariant,
    mlModel,
    addToBlacklist,
    removeFromBlacklist,
    addToWhitelist,
    hideGenre,
    unhideGenre,
    getCollaborativeRecommendations
  } = useMLMatching(user?.id || '');
  useEffect(() => {
    getCollaborativeRecommendations();
  }, []);
  if (!preferences || !mlModel) return null;
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/browse" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Browse
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Brain className="w-10 h-10 mr-3 text-indigo-600 dark:text-indigo-400" />
            Smart Matching Preferences
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Customize your matching algorithm and improve recommendations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Stats */}
          <div className="space-y-6">
            {/* ML Model Info */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center">
                  <Brain className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    ML Model
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Version {mlModel.version}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Accuracy
                  </span>
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    {(mlModel.accuracy * 100).toFixed(1)}%
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Last Trained
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {mlModel.lastTrained.toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Features
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {mlModel.features.length}
                  </span>
                </div>
              </div>
            </Card>

            {/* A/B Test Variant */}
            {activeVariant && <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <TestTube className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      A/B Test
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Active Variant
                    </p>
                  </div>
                </div>

                <div className="mb-3">
                  <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                    {activeVariant.name}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Conversion Rate
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {activeVariant.metrics.conversionRate}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Avg Match Score
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {activeVariant.metrics.avgMatchScore}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Satisfaction
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {activeVariant.metrics.userSatisfaction}/5
                    </span>
                  </div>
                </div>
              </Card>}

            {/* Collaborative Recommendations */}
            {collaborativeRecs.length > 0 && <CollaborativeRecsWidget recommendations={collaborativeRecs} onViewOpening={id => window.location.href = `/opening/${id}`} />}
          </div>

          {/* Right Column - Preferences */}
          <div className="lg:col-span-2">
            <MatchPreferencesPanel preferences={preferences} onAddToBlacklist={addToBlacklist} onRemoveFromBlacklist={removeFromBlacklist} onAddToWhitelist={addToWhitelist} onHideGenre={hideGenre} onUnhideGenre={unhideGenre} />
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}