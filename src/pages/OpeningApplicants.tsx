import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, ExternalLink, Check, X, MessageSquare, User } from 'lucide-react';
import { Header } from '../components/Header';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { mockOpenings } from '../data/mockOpenings';
import { mockApplications } from '../data/mockApplications';
import { useMessages } from '../hooks/useMessages';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
export function OpeningApplicants() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const opening = mockOpenings.find(o => o.id === id);
  const applicants = mockApplications.filter(a => a.openingId === id);
  const {
    createThread
  } = useMessages();
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  if (!opening) {
    return <div>Opening not found</div>;
  }
  const handleMessage = (artistId: string) => {
    if (!user) return;
    const threadId = createThread(opening.id, artistId, user.id);
    navigate(`/messages/${threadId}`);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Applicants for {opening.headliner}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1.5" />
              {opening.venue}, {opening.city}
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1.5" />
              {new Date(opening.date).toLocaleDateString()}
            </div>
            <Badge variant="secondary">
              {applicants.length} Total Applicants
            </Badge>
          </div>
        </div>

        <div className="space-y-4">
          {applicants.length > 0 ? applicants.map(app => <Card key={app.id} className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Link to={`/applicant/${app.artistId}/opening/${opening.id}`} className="group">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors inline-flex items-center">
                            {app.bandName}
                            <User className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Contact: {app.artistName}
                        </p>
                      </div>
                      <Badge variant={app.status === 'accepted' ? 'success' : app.status === 'denied' ? 'default' : 'secondary'}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </Badge>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 mb-4">
                      <p className="text-gray-700 dark:text-gray-300 italic">
                        "{app.message}"
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {app.epkLink && <a href={app.epkLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          View EPK / Music Links
                        </a>}
                      <Link to={`/applicant/${app.artistId}/opening/${opening.id}`} className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <User className="w-4 h-4 mr-1" />
                        View Full Profile
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 min-w-[160px] border-l border-gray-100 dark:border-gray-700 pl-0 md:pl-6 pt-4 md:pt-0 border-t md:border-t-0">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                      Actions
                    </span>

                    {app.status === 'pending' ? <>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white border-none">
                          <Check className="w-4 h-4 mr-2" /> Accept
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20">
                          <X className="w-4 h-4 mr-2" /> Deny
                        </Button>
                      </> : <Button size="sm" variant="outline" onClick={() => handleMessage(app.artistId)}>
                        <MessageSquare className="w-4 h-4 mr-2" /> Message
                      </Button>}

                    <span className="text-xs text-gray-400 dark:text-gray-500 mt-auto pt-2">
                      Applied {new Date(app.appliedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </Card>) : <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">
                No applicants yet.
              </p>
            </div>}
        </div>
      </main>
    </div>;
}