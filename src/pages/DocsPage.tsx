import React, { useState } from 'react';
import { BookOpen, Video, AlertCircle, Megaphone, Code, Search, ThumbsUp, ThumbsDown, Play, Clock, Eye } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { useDocumentation } from '../hooks/useDocumentation';
export function DocsPage() {
  const {
    docs,
    videos,
    troubleshooting,
    releaseNotes,
    apiDocs,
    markHelpful,
    searchDocs,
    searchVideos
  } = useDocumentation();
  const [activeTab, setActiveTab] = useState<'guides' | 'videos' | 'api' | 'troubleshooting' | 'releases'>('guides');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const tabs = [{
    id: 'guides',
    label: 'User Guides',
    icon: BookOpen
  }, {
    id: 'videos',
    label: 'Video Tutorials',
    icon: Video
  }, {
    id: 'api',
    label: 'API Docs',
    icon: Code
  }, {
    id: 'troubleshooting',
    label: 'Troubleshooting',
    icon: AlertCircle
  }, {
    id: 'releases',
    label: 'Release Notes',
    icon: Megaphone
  }];
  const filteredDocs = searchQuery ? searchDocs(searchQuery) : docs;
  const filteredVideos = searchQuery ? searchVideos(searchQuery) : videos;
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Hero */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Documentation Hub
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Everything you need to succeed with Opener
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search documentation..." className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map(tab => {
            const Icon = tab.icon;
            return <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${activeTab === tab.id ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'}`}>
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>;
          })}
          </div>
        </div>

        {/* User Guides Tab */}
        {activeTab === 'guides' && <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-4">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                  All Guides
                </h3>
                <div className="space-y-2">
                  {filteredDocs.map(doc => <button key={doc.id} onClick={() => setSelectedDoc(doc.id)} className={`w-full text-left p-3 rounded-lg transition-colors ${selectedDoc === doc.id ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                      <p className="font-medium text-sm">{doc.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {doc.views.toLocaleString()} views
                      </p>
                    </button>)}
                </div>
              </Card>
            </div>

            {/* Content */}
            <div className="lg:col-span-2">
              {selectedDoc ? <Card className="p-8">
                  {(() => {
              const doc = docs.find(d => d.id === selectedDoc);
              if (!doc) return null;
              return <>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                          {doc.title}
                        </h2>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6">
                          <span>
                            Updated {doc.lastUpdated.toLocaleDateString()}
                          </span>
                          <span>•</span>
                          <span>{doc.views.toLocaleString()} views</span>
                        </div>

                        <div className="prose dark:prose-invert max-w-none mb-8">
                          <div dangerouslySetInnerHTML={{
                    __html: doc.content.replace(/\n/g, '<br/>')
                  }} />
                        </div>

                        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                            Was this helpful?
                          </p>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => markHelpful(doc.id, true)}>
                              <ThumbsUp className="w-4 h-4 mr-2" />
                              Yes ({doc.helpful})
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => markHelpful(doc.id, false)}>
                              <ThumbsDown className="w-4 h-4 mr-2" />
                              No ({doc.notHelpful})
                            </Button>
                          </div>
                        </div>
                      </>;
            })()}
                </Card> : <Card className="p-8 text-center">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Select a guide from the sidebar to get started
                  </p>
                </Card>}
            </div>
          </div>}

        {/* Video Tutorials Tab */}
        {activeTab === 'videos' && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map(video => <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedVideo(video.id)}>
                <div className="relative aspect-video bg-gray-200 dark:bg-gray-800">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/75 rounded text-white text-xs">
                    {formatDuration(video.duration)}
                  </div>
                </div>
                <div className="p-4">
                  <Badge className="mb-2 capitalize">
                    {video.category.replace('-', ' ')}
                  </Badge>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {video.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {video.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="w-3 h-3" />
                      {video.likes.toLocaleString()}
                    </span>
                  </div>
                </div>
              </Card>)}
          </div>}

        {/* API Docs Tab */}
        {activeTab === 'api' && <div className="space-y-8">
            {apiDocs.map((endpoint, index) => <Card key={index} className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <Badge className={endpoint.method === 'GET' ? 'bg-blue-100 text-blue-700' : endpoint.method === 'POST' ? 'bg-green-100 text-green-700' : endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-700' : endpoint.method === 'DELETE' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}>
                    {endpoint.method}
                  </Badge>
                  <div className="flex-1">
                    <code className="text-lg font-mono font-bold text-gray-900 dark:text-white">
                      {endpoint.endpoint}
                    </code>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                      {endpoint.description}
                    </p>
                  </div>
                </div>

                {endpoint.parameters && endpoint.parameters.length > 0 && <div className="mb-6">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                      Parameters
                    </h4>
                    <div className="space-y-3">
                      {endpoint.parameters.map((param, i) => <div key={i} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                              {param.name}
                            </code>
                            <Badge variant="outline" className="text-xs">
                              {param.type}
                            </Badge>
                            {param.required && <Badge className="bg-red-100 text-red-700 text-xs">
                                required
                              </Badge>}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {param.description}
                          </p>
                          <code className="text-xs text-gray-500 dark:text-gray-500">
                            Example: {JSON.stringify(param.example)}
                          </code>
                        </div>)}
                    </div>
                  </div>}

                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                    Responses
                  </h4>
                  <div className="space-y-3">
                    {endpoint.responses.map((response, i) => <div key={i}>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={response.code === 200 || response.code === 201 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                            {response.code}
                          </Badge>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {response.description}
                          </span>
                        </div>
                        <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
                          {JSON.stringify(response.example, null, 2)}
                        </pre>
                      </div>)}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                    Code Examples
                  </h4>
                  <div className="space-y-3">
                    {endpoint.codeExamples.map((example, i) => <div key={i}>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 capitalize">
                          {example.language}
                        </p>
                        <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
                          {example.code}
                        </pre>
                      </div>)}
                  </div>
                </div>
              </Card>)}
          </div>}

        {/* Troubleshooting Tab */}
        {activeTab === 'troubleshooting' && <div className="space-y-6">
            {troubleshooting.map(issue => <Card key={issue.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className={`w-6 h-6 flex-shrink-0 ${issue.severity === 'high' ? 'text-red-600' : issue.severity === 'medium' ? 'text-yellow-600' : 'text-blue-600'}`} />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {issue.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-4">
                        <Badge className="capitalize">{issue.category}</Badge>
                        <Badge className={issue.severity === 'high' ? 'bg-red-100 text-red-700' : issue.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}>
                          {issue.severity}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right text-sm text-gray-500 dark:text-gray-400">
                    <p>{issue.views.toLocaleString()} views</p>
                    <p>{issue.resolved.toLocaleString()} resolved</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                      Problem
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {issue.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                      Solution
                    </h4>
                    <div className="prose dark:prose-invert max-w-none">
                      <div dangerouslySetInnerHTML={{
                  __html: issue.solution.replace(/\n/g, '<br/>')
                }} />
                    </div>
                  </div>
                </div>
              </Card>)}
          </div>}

        {/* Release Notes Tab */}
        {activeTab === 'releases' && <div className="space-y-8">
            {releaseNotes.map(release => <Card key={release.id} className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Version {release.version}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Released {release.date.toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className={release.type === 'major' ? 'bg-purple-100 text-purple-700' : release.type === 'minor' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}>
                    {release.type}
                  </Badge>
                </div>

                {release.breaking && release.breaking.length > 0 && <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg">
                    <h3 className="font-bold text-red-900 dark:text-red-100 mb-2">
                      ⚠️ Breaking Changes
                    </h3>
                    <ul className="space-y-1">
                      {release.breaking.map((item, i) => <li key={i} className="text-sm text-red-800 dark:text-red-200">
                          • {item}
                        </li>)}
                    </ul>
                  </div>}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                      ✨ New Features
                    </h3>
                    <ul className="space-y-2">
                      {release.features.map((feature, i) => <li key={i} className="text-sm text-gray-600 dark:text-gray-400">
                          • {feature}
                        </li>)}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                      🚀 Improvements
                    </h3>
                    <ul className="space-y-2">
                      {release.improvements.map((improvement, i) => <li key={i} className="text-sm text-gray-600 dark:text-gray-400">
                          • {improvement}
                        </li>)}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                      🐛 Bug Fixes
                    </h3>
                    <ul className="space-y-2">
                      {release.bugFixes.map((fix, i) => <li key={i} className="text-sm text-gray-600 dark:text-gray-400">
                          • {fix}
                        </li>)}
                    </ul>
                  </div>
                </div>
              </Card>)}
          </div>}
      </main>

      <Footer />
    </div>;
}