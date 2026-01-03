import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { UpgradeModal } from './UpgradeModal';
import { SubscriptionTier } from '../data/mockUsers';
import { useSubscription } from '../hooks/useSubscription';
interface LockedFeatureProps {
  requiredTier: SubscriptionTier;
  featureName: string;
  description?: string;
  children: React.ReactNode;
  blur?: boolean;
}
export function LockedFeature({
  requiredTier,
  featureName,
  description,
  children,
  blur = true
}: LockedFeatureProps) {
  const [showModal, setShowModal] = useState(false);
  const {
    checkFeatureAccess
  } = useSubscription();
  const hasAccess = checkFeatureAccess(requiredTier);
  if (hasAccess) {
    return <>{children}</>;
  }
  return <>
      <div className="relative cursor-pointer group" onClick={() => setShowModal(true)}>
        {/* Blurred content */}
        <div className={blur ? 'filter blur-sm pointer-events-none select-none' : 'opacity-50 pointer-events-none select-none'}>
          {children}
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent flex items-center justify-center rounded-xl transition-all duration-200 group-hover:from-gray-900/90 group-hover:via-gray-900/50">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <p className="text-white font-semibold text-sm mb-1">
              {featureName}
            </p>
            <p className="text-white/80 text-xs">
              Upgrade to {requiredTier} to unlock
            </p>
          </div>
        </div>
      </div>

      <UpgradeModal isOpen={showModal} onClose={() => setShowModal(false)} featureName={featureName} requiredTier={requiredTier} description={description} />
    </>;
}