import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter } from 'lucide-react';
import { Header } from '../components/Header';
import { SwipeDiscovery } from '../components/SwipeDiscovery';
import { mockOpenings } from '../data/mockOpenings';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
export function SwipePage() {
  const navigate = useNavigate();
  const {
    user
  } = useAuth();
  // Filter openings based on user preferences if available
  const filteredOpenings = useMemo(() => {
    if (!user) return mockOpenings;
    // Simple filter logic for demo
    return mockOpenings.filter(o => o.compensation === 'paid' || o.compensation === 'door-split');
  }, [user]);
  const handleLike = (opening: any) => {
    console.log('Liked:', opening.id);
    // In real app: save to favorites
  };
  const handlePass = (opening: any) => {
    console.log('Passed:', opening.id);
    // In real app: mark as seen/passed
  };
  const handleSuperLike = (opening: any) => {
    console.log('Super Liked:', opening.id);
    // In real app: immediate application or special save
    navigate(`/opening/${opening.id}`);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300 overflow-hidden">
      <Header />

      <main className="flex-1 flex flex-col relative max-w-md mx-auto w-full p-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" size="sm" onClick={() => navigate('/browse')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500">
              Discovery Mode
            </span>
            <Button variant="outline" size="sm" className="rounded-full w-8 h-8 p-0 flex items-center justify-center">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Swipe Area */}
        <div className="flex-1 flex flex-col justify-center">
          <SwipeDiscovery openings={filteredOpenings} onLike={handleLike} onPass={handlePass} onSuperLike={handleSuperLike} />
        </div>

        <div className="text-center text-xs text-gray-400 mt-4 mb-2">
          Swipe Right to Save • Left to Pass • Up to Apply
        </div>
      </main>
    </div>;
}