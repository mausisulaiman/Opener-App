import React, { useState } from 'react';
import { Check, RefreshCw, Settings, X, ExternalLink } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Integration } from '../hooks/useIntegrations';
interface IntegrationCardProps {
  integration: Integration;
  availableConfig: {
    name: string;
    description: string;
    features: string[];
    permissions: string[];
  };
  onConnect: () => void;
  onDisconnect: () => void;
  onSync: () => void;
  onToggleAutoSync: () => void;
  isConnecting?: boolean;
}
export function IntegrationCard({
  integration,
  availableConfig,
  onConnect,
  onDisconnect,
  onSync,
  onToggleAutoSync,
  isConnecting = false
}: IntegrationCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const handleSync = async () => {
    setIsSyncing(true);
    await onSync();
    setIsSyncing(false);
  };
  return <Card className={`p-6 transition-all ${integration.connected ? 'border-2 border-green-500 bg-green-50 dark:bg-green-950/20' : 'hover:shadow-lg'}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center text-2xl shadow-sm border border-gray-200 dark:border-gray-700">
            {integration.icon}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              {integration.name}
              {integration.connected && <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  <Check className="w-3 h-3 mr-1" />
                  Connected
                </Badge>}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {availableConfig.description}
            </p>
          </div>
        </div>
        <button onClick={() => setShowDetails(!showDetails)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Features */}
      {!showDetails && <ul className="space-y-2 mb-4">
          {availableConfig.features.slice(0, 3).map((feature, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
              <span className="text-green-500 mt-0.5">✓</span>
              {feature}
            </li>)}
        </ul>}

      {/* Details */}
      {showDetails && <div className="mb-4 space-y-4">
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2">
              Permissions
            </h4>
            <div className="flex flex-wrap gap-2">
              {availableConfig.permissions.map((permission, i) => <Badge key={i} variant="outline" className="text-xs">
                  {permission}
                </Badge>)}
            </div>
          </div>

          {integration.connected && <>
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">
                    Connected
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {integration.connectedAt?.toLocaleDateString()}
                  </span>
                </div>
                {integration.lastSync && <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      Last Sync
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      {integration.lastSync.toLocaleTimeString()}
                    </span>
                  </div>}
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Auto-sync
                </span>
                <button onClick={onToggleAutoSync} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${integration.autoSync ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${integration.autoSync ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </>}
        </div>}

      {/* Actions */}
      <div className="flex gap-2">
        {integration.connected ? <>
            <Button onClick={handleSync} disabled={isSyncing} variant="outline" size="sm" fullWidth>
              <RefreshCw className={`w-4 h-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Syncing...' : 'Sync Now'}
            </Button>
            <Button onClick={onDisconnect} variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20">
              <X className="w-4 h-4 mr-2" />
              Disconnect
            </Button>
          </> : <Button onClick={onConnect} disabled={isConnecting} fullWidth className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
            {isConnecting ? 'Connecting...' : <>
                <ExternalLink className="w-4 h-4 mr-2" />
                Connect {integration.name}
              </>}
          </Button>}
      </div>
    </Card>;
}