import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, AlertTriangle, CheckCircle, XCircle, Search, RefreshCw } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { scanForBots, BotDetectionResult, generateBotReport } from '../utils/botDetection';
import { mockUsers } from '../data/mockUsers';
interface UserWithDetection {
  user: any;
  detection: BotDetectionResult;
}
export function AdminBotDetectionPage() {
  const [users, setUsers] = useState<UserWithDetection[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRisk, setFilterRisk] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  useEffect(() => {
    performScan();
  }, []);
  const performScan = async () => {
    setIsScanning(true);
    const results = await scanForBots(mockUsers);
    const usersWithDetection = results.map(result => ({
      user: mockUsers.find(u => u.id === result.userId)!,
      detection: result.result
    }));
    setUsers(usersWithDetection);
    setIsScanning(false);
  };
  const filteredUsers = users.filter(({
    user,
    detection
  }) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.bandName && user.bandName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRisk = filterRisk === 'all' || detection.riskLevel === filterRisk;
    return matchesSearch && matchesRisk;
  });
  const suspiciousCount = users.filter(u => u.detection.isSuspicious).length;
  const highRiskCount = users.filter(u => u.detection.riskLevel === 'high').length;
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Bot Detection System
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Automated detection and management of suspicious accounts
            </p>
          </div>
          <Button onClick={performScan} disabled={isScanning} className="flex items-center gap-2">
            <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
            {isScanning ? 'Scanning...' : 'Rescan All'}
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Total Users
              </div>
              <Shield className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {users.length}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Suspicious
              </div>
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
              {suspiciousCount}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                High Risk
              </div>
              <XCircle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-red-600 dark:text-red-400">
              {highRiskCount}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Clean
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">
              {users.length - suspiciousCount}
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input placeholder="Search by name..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full" />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setFilterRisk('all')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterRisk === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                All
              </button>
              <button onClick={() => setFilterRisk('high')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterRisk === 'high' ? 'bg-red-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                High Risk
              </button>
              <button onClick={() => setFilterRisk('medium')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterRisk === 'medium' ? 'bg-yellow-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                Medium Risk
              </button>
              <button onClick={() => setFilterRisk('low')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterRisk === 'low' ? 'bg-green-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                Low Risk
              </button>
            </div>
          </div>
        </Card>

        {/* User List */}
        <div className="space-y-4">
          {filteredUsers.map(({
          user,
          detection
        }) => <Card key={user.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {user.bandName || user.name}
                      </h3>
                      <Badge className={getRiskColor(detection.riskLevel)}>
                        {detection.riskLevel.toUpperCase()} RISK
                      </Badge>
                      {detection.isSuspicious && <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                          SUSPICIOUS
                        </Badge>}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {user.email} • {user.type}
                    </p>

                    {detection.flags.length > 0 && <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Detected Issues:
                        </p>
                        <ul className="space-y-1">
                          {detection.flags.map((flag, index) => <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                              <span className="text-red-500 mr-2">•</span>
                              {flag}
                            </li>)}
                        </ul>
                      </div>}
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <div className="text-right mb-2">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {detection.confidence}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      Confidence
                    </div>
                  </div>
                  <Link to={`/applicant/${user.id}`}>
                    <Button size="sm" variant="outline" fullWidth>
                      View Profile
                    </Button>
                  </Link>
                  {detection.isSuspicious && <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white" onClick={() => {
                if (confirm(`Suspend account for ${user.name}?`)) {
                  console.log('Suspending user:', user.id);
                  alert('User suspended (demo)');
                }
              }}>
                      Suspend
                    </Button>}
                </div>
              </div>
            </Card>)}
        </div>

        {filteredUsers.length === 0 && <Card className="p-12 text-center">
            <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              No users found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your filters or search query
            </p>
          </Card>}
      </main>

      <Footer />
    </div>;
}