import React, { useState } from 'react';
import { X, QrCode, MapPin, Camera, CheckCircle2, Loader } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { useTrustSystem } from '../hooks/useTrustSystem';
interface AttendanceVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  showId: string;
  showName: string;
  venueName: string;
  showDate: Date;
  userId: string;
}
export function AttendanceVerificationModal({
  isOpen,
  onClose,
  showId,
  showName,
  venueName,
  showDate,
  userId
}: AttendanceVerificationModalProps) {
  const {
    verifyAttendance
  } = useTrustSystem();
  const [verificationMethod, setVerificationMethod] = useState<'qr' | 'location' | 'ticket' | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const handleVerify = async (method: 'qr_code' | 'geolocation' | 'ticket_stub') => {
    setIsVerifying(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    await verifyAttendance(showId, userId, method);
    setIsVerifying(false);
    setVerified(true);
  };
  if (!isOpen) return null;
  if (verified) {
    return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Attendance Verified!
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your attendance has been verified. This helps build trust and
            unlocks the "Verified Booking" badge.
          </p>
          <Button onClick={onClose} fullWidth>
            Close
          </Button>
        </Card>
      </div>;
  }
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <Card className="w-full max-w-lg">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                Verify Attendance
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {showName} at {venueName}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {showDate.toLocaleDateString()}
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {!verificationMethod ? <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Choose how you'd like to verify your attendance:
              </p>

              <button onClick={() => setVerificationMethod('qr')} className="w-full p-6 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-600 transition-colors text-left group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <QrCode className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                      Scan QR Code
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Scan the venue's QR code at the show
                    </p>
                  </div>
                </div>
              </button>

              <button onClick={() => setVerificationMethod('location')} className="w-full p-6 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-600 transition-colors text-left group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                      Location Verification
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Verify using your GPS location at the venue
                    </p>
                  </div>
                </div>
              </button>

              <button onClick={() => setVerificationMethod('ticket')} className="w-full p-6 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-600 transition-colors text-left group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Camera className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                      Upload Ticket/Photo
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Upload a photo of your ticket or from the show
                    </p>
                  </div>
                </div>
              </button>
            </div> : <div className="text-center py-8">
              {isVerifying ? <>
                  <Loader className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Verifying your attendance...
                  </p>
                </> : <>
                  <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    {verificationMethod === 'qr' && <QrCode className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />}
                    {verificationMethod === 'location' && <MapPin className="w-8 h-8 text-green-600 dark:text-green-400" />}
                    {verificationMethod === 'ticket' && <Camera className="w-8 h-8 text-purple-600 dark:text-purple-400" />}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {verificationMethod === 'qr' && 'Scan QR Code'}
                    {verificationMethod === 'location' && 'Enable Location'}
                    {verificationMethod === 'ticket' && 'Upload Photo'}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                    {verificationMethod === 'qr' && 'Point your camera at the venue QR code'}
                    {verificationMethod === 'location' && "Allow location access to verify you're at the venue"}
                    {verificationMethod === 'ticket' && 'Take a photo of your ticket or from the show'}
                  </p>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setVerificationMethod(null)} fullWidth>
                      Back
                    </Button>
                    <Button onClick={() => handleVerify(verificationMethod === 'qr' ? 'qr_code' : verificationMethod === 'location' ? 'geolocation' : 'ticket_stub')} fullWidth className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
                      Verify Now
                    </Button>
                  </div>
                </>}
            </div>}
        </div>
      </Card>
    </div>;
}