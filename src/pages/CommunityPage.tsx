import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, GraduationCap, TrendingUp, Award, MessageCircle, Search, Filter, Star, Clock, MapPin, ArrowRight, BookOpen, Target, Lightbulb } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
import { mockMentors } from '../data/mockMentorships';
import { mockMasterclasses, getMasterclassLimit } from '../data/mockMasterclasses';
import { mockSceneReports } from '../data/mockSceneReports';
import { mockSuccessStories } from '../data/mockSuccessStories';
import { mockForumCategories } from '../data/mockForumPosts';
export function CommunityPage() {
  const {
    user
  } = useAuth();
  const [activeTab, setActiveTab] = useState<'mentors' | 'masterclasses' | 'reports' | 'stories' | 'forum'>('mentors');
  const userTier = user?.subscriptionTier || 'bronze';
  const masterclassLimit = getMasterclassLimit(userTier);
  const hasBasePlan = userTier !== 'bronze';
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Community & Education
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Learn from experienced artists, connect with mentors, and stay ahead
            of industry trends.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto mt-3">
            We're building a community that looks out for each other—on stage
            and off.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-8">
          <TabButton active={activeTab === 'mentors'} onClick={() => setActiveTab('mentors')} icon={Users} label="Mentors" badge={hasBasePlan ? undefined : 'Upgrade'} />
          <TabButton active={activeTab === 'masterclasses'} onClick={() => setActiveTab('masterclasses')} icon={GraduationCap} label="Masterclasses" badge={masterclassLimit === 0 ? 'Upgrade' : undefined} />
          <TabButton active={activeTab === 'reports'} onClick={() => setActiveTab('reports')} icon={TrendingUp} label="Scene Reports" badge={hasBasePlan ? undefined : 'Upgrade'} />
          <TabButton active={activeTab === 'stories'} onClick={() => setActiveTab('stories')} icon={Award} label="Success Stories" />
          <TabButton active={activeTab === 'forum'} onClick={() => setActiveTab('forum')} icon={MessageCircle} label="Forum" />
        </div>

        {/* Content Sections */}
        {activeTab === 'mentors' && <MentorsSection hasAccess={hasBasePlan} />}
        {activeTab === 'masterclasses' && <MasterclassesSection hasAccess={masterclassLimit > 0} limit={masterclassLimit} userTier={userTier} />}
        {activeTab === 'reports' && <SceneReportsSection hasAccess={hasBasePlan} />}
        {activeTab === 'stories' && <SuccessStoriesSection />}
        {activeTab === 'forum' && <ForumSection />}
      </main>

      <Footer />
    </div>;
}
function TabButton({
  active,
  onClick,
  icon: Icon,
  label,
  badge
}: {
  active: boolean;
  onClick: () => void;
  icon: any;
  label: string;
  badge?: string;
}) {
  return <button onClick={onClick} className={`flex items-center px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all relative whitespace-nowrap ${active ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}>
      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 flex-shrink-0" />
      <span className="hidden xs:inline sm:inline">{label}</span>
      {badge && <Badge variant="default" className="ml-1 sm:ml-2 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs px-1.5 py-0.5">
          {badge}
        </Badge>}
    </button>;
}
function MentorsSection({
  hasAccess
}: {
  hasAccess: boolean;
}) {
  if (!hasAccess) {
    return <Card className="p-12 text-center">
        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Mentor Matching
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          Connect with experienced artists who can guide your career. Available
          with Basic plan and above.
        </p>
        <Link to="/pricing">
          <Button size="lg">Upgrade to Access Mentors</Button>
        </Link>
      </Card>;
  }
  return <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Find a Mentor
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Connect with experienced artists in your genre
          </p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="Search mentors..." className="w-64" />
          <Button variant="outline">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockMentors.map(mentor => <Card key={mentor.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {mentor.name}
                </h3>
                {mentor.bandName && <p className="text-sm text-gray-500 dark:text-gray-400">
                    {mentor.bandName}
                  </p>}
              </div>
              <Badge variant={mentor.availability === 'available' ? 'success' : 'default'} className={mentor.availability === 'limited' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : ''}>
                {mentor.availability}
              </Badge>
            </div>

            <div className="flex items-center gap-1 mb-3">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {mentor.rating}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                ({mentor.reviewCount} reviews)
              </span>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {mentor.bio}
            </p>

            <div className="mb-4">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
                Expertise
              </p>
              <div className="flex flex-wrap gap-2">
                {mentor.expertise.map(skill => <Badge key={skill} variant="outline" className="text-xs">
                    {skill}
                  </Badge>)}
              </div>
            </div>

            <Button fullWidth disabled={mentor.availability === 'unavailable'}>
              Request Mentorship
            </Button>
          </Card>)}
      </div>
    </div>;
}
function MasterclassesSection({
  hasAccess,
  limit,
  userTier
}: {
  hasAccess: boolean;
  limit: number;
  userTier: string;
}) {
  if (!hasAccess) {
    return <Card className="p-12 text-center">
        <GraduationCap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Masterclasses
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          Learn from industry experts. Booking strategy, stage presence,
          contracts, and more.
        </p>
        <Link to="/pricing">
          <Button size="lg">Upgrade to Access Masterclasses</Button>
        </Link>
      </Card>;
  }
  return <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Masterclasses
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {limit === -1 ? 'Unlimited access to all masterclasses' : `Access up to ${limit} masterclasses per month`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockMasterclasses.map(masterclass => {
        const tierOrder = ['bronze', 'silver', 'gold', 'platinum'];
        const hasRequiredTier = tierOrder.indexOf(userTier) >= tierOrder.indexOf(masterclass.requiredTier);
        return <Card key={masterclass.id} className={`p-6 ${!hasRequiredTier ? 'opacity-60' : ''}`}>
              <div className="flex items-start justify-between mb-4">
                <Badge variant="outline" className="text-xs">
                  {masterclass.category}
                </Badge>
                <Badge variant={masterclass.level === 'beginner' ? 'success' : masterclass.level === 'intermediate' ? 'default' : 'default'} className={masterclass.level === 'intermediate' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : masterclass.level === 'advanced' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : ''}>
                  {masterclass.level}
                </Badge>
              </div>

              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                {masterclass.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                by {masterclass.instructor}
              </p>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {masterclass.description}
              </p>

              <div className="flex items-center gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {masterclass.duration} min
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                  {masterclass.rating}
                </div>
              </div>

              {!hasRequiredTier ? <div className="text-center py-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    Requires{' '}
                    {masterclass.requiredTier.charAt(0).toUpperCase() + masterclass.requiredTier.slice(1)}{' '}
                    tier
                  </p>
                  <Link to="/pricing">
                    <Button size="sm" variant="outline" fullWidth>
                      Upgrade
                    </Button>
                  </Link>
                </div> : <Button fullWidth>Enroll Now</Button>}
            </Card>;
      })}
      </div>
    </div>;
}
function SceneReportsSection({
  hasAccess
}: {
  hasAccess: boolean;
}) {
  if (!hasAccess) {
    return <Card className="p-12 text-center">
        <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Regional Scene Reports
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          Stay ahead with monthly market insights, booking trends, and emerging
          opportunities in your region.
        </p>
        <Link to="/pricing">
          <Button size="lg">Upgrade to Access Reports</Button>
        </Link>
      </Card>;
  }
  return <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Regional Scene Reports
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Monthly insights on booking trends and opportunities
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockSceneReports.map(report => <Card key={report.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {report.city}, {report.state}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {report.month} {report.year}
                </p>
              </div>
              <Badge variant="success" className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />+{report.bookingActivity}%
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Avg Guarantee
                </p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  ${report.averageGuarantee}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Avg Attendance
                </p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {report.averageAttendance}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Activity
                </p>
                <p className="text-lg font-bold text-green-600 dark:text-green-400">
                  +{report.bookingActivity}%
                </p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Hot Genres
              </p>
              <div className="flex flex-wrap gap-2">
                {report.hotGenres.map(genre => <Badge key={genre} variant="outline">
                    {genre}
                  </Badge>)}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center">
                <Lightbulb className="w-4 h-4 mr-1 text-yellow-500" />
                Key Insights
              </p>
              <ul className="space-y-1">
                {report.insights.slice(0, 3).map((insight, i) => <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                    <span className="mr-2">•</span>
                    {insight}
                  </li>)}
              </ul>
            </div>

            <Button variant="outline" fullWidth>
              View Full Report <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>)}
      </div>
    </div>;
}
function SuccessStoriesSection() {
  return <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Success Stories
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Real artists, real results
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {mockSuccessStories.map(story => <Card key={story.id} className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {story.artistName.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {story.bandName || story.artistName}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  {story.location}
                </p>
                <div className="flex gap-2 mt-1">
                  {story.genre.map(g => <Badge key={g} variant="outline" className="text-xs">
                      {g}
                    </Badge>)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {story.metrics.showsBooked}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Shows
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {story.metrics.venuesPlayed}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Venues
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {(story.metrics.fansGained / 1000).toFixed(1)}k
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Fans</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  +{story.metrics.revenueGrowth}%
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Revenue
                </p>
              </div>
            </div>

            <blockquote className="border-l-4 border-indigo-500 pl-4 mb-6 italic text-gray-700 dark:text-gray-300">
              "{story.quote}"
            </blockquote>

            <Button variant="outline" fullWidth>
              Read Full Story <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>)}
      </div>
    </div>;
}
function ForumSection() {
  return <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Community Forum
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Connect with other artists and share knowledge
          </p>
        </div>
        <Button>
          <MessageCircle className="w-4 h-4 mr-2" />
          New Thread
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockForumCategories.map(category => <Card key={category.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {category.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span>{category.threadCount} threads</span>
                  <span>•</span>
                  <span>{category.postCount} posts</span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>)}
      </div>
    </div>;
}