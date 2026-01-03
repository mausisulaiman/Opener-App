import React, { useState } from 'react';
import { X, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { useAuth } from '../hooks/useAuth';
interface VerificationRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}
export function VerificationRequestModal({
  isOpen,
  onClose,
  onSubmit
}: VerificationRequestModalProps) {
  const {
    user
  } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    dateOfBirth: '',
    address: '',
    phoneNumber: '',
    businessName: '',
    businessType: '',
    taxId: '',
    businessAddress: '',
    website: ''
  });
  const [uploadedDocs, setUploadedDocs] = useState<string[]>([]);
  if (!isOpen) return null;
  const isPromoter = user?.type === 'promoter';
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileNames = Array.from(files).map(f => f.name);
      setUploadedDocs(prev => [...prev, ...fileNames]);
    }
  };
  const handleSubmit = () => {
    const documents = uploadedDocs.map((fileName, index) => ({
      id: `doc${Date.now()}_${index}`,
      type: index === 0 ? 'id' : 'other',
      fileName,
      uploadedAt: new Date().toISOString(),
      status: 'pending' as const
    }));
    onSubmit({
      userId: user?.id,
      userName: user?.name,
      userType: user?.type,
      verificationType: isPromoter ? 'business' : 'identity',
      ...formData,
      documents
    });
    // Reset form
    setStep(1);
    setFormData({
      fullName: user?.name || '',
      dateOfBirth: '',
      address: '',
      phoneNumber: '',
      businessName: '',
      businessType: '',
      taxId: '',
      businessAddress: '',
      website: ''
    });
    setUploadedDocs([]);
    onClose();
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Verification Request
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Step {step} of 3
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 && <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                      Why verify?
                    </h3>
                    <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                      <li>• Build trust with other users</li>
                      <li>• Get priority in search results</li>
                      <li>• Access premium features</li>
                      <li>
                        • Show you're a legitimate{' '}
                        {isPromoter ? 'business' : 'artist'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Personal Information
              </h3>

              <Input label="Full Legal Name" value={formData.fullName} onChange={e => setFormData({
            ...formData,
            fullName: e.target.value
          })} required />

              <Input label="Date of Birth" type="date" value={formData.dateOfBirth} onChange={e => setFormData({
            ...formData,
            dateOfBirth: e.target.value
          })} required />

              <Input label="Phone Number" type="tel" value={formData.phoneNumber} onChange={e => setFormData({
            ...formData,
            phoneNumber: e.target.value
          })} required />

              <Input label="Address" value={formData.address} onChange={e => setFormData({
            ...formData,
            address: e.target.value
          })} required />
            </div>}

          {step === 2 && isPromoter && <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Business Information
              </h3>

              <Input label="Business Name" value={formData.businessName} onChange={e => setFormData({
            ...formData,
            businessName: e.target.value
          })} required />

              <Input label="Business Type" placeholder="e.g., LLC, Corporation, Sole Proprietorship" value={formData.businessType} onChange={e => setFormData({
            ...formData,
            businessType: e.target.value
          })} required />

              <Input label="Tax ID / EIN" value={formData.taxId} onChange={e => setFormData({
            ...formData,
            taxId: e.target.value
          })} required />

              <Input label="Business Address" value={formData.businessAddress} onChange={e => setFormData({
            ...formData,
            businessAddress: e.target.value
          })} required />

              <Input label="Website (optional)" type="url" value={formData.website} onChange={e => setFormData({
            ...formData,
            website: e.target.value
          })} />
            </div>}

          {step === (isPromoter ? 3 : 2) && <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Upload Documents
              </h3>

              <div className="bg-gray-50 dark:bg-gray-900 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Upload required documents:
                </p>
                <ul className="text-sm text-gray-500 dark:text-gray-500 mb-4 text-left max-w-md mx-auto">
                  <li>• Government-issued ID (required)</li>
                  {isPromoter && <>
                      <li>• Business license (required)</li>
                      <li>• Tax documents (required)</li>
                    </>}
                  <li>• Proof of address (utility bill, bank statement)</li>
                </ul>
                <input type="file" multiple accept="image/*,.pdf" onChange={handleFileUpload} className="hidden" id="file-upload" />
                <label htmlFor="file-upload">
                  <Button as="span" variant="outline">
                    Choose Files
                  </Button>
                </label>
              </div>

              {uploadedDocs.length > 0 && <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Uploaded Documents:
                  </p>
                  {uploadedDocs.map((doc, index) => <div key={index} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                        <span className="text-sm text-gray-900 dark:text-white">
                          {doc}
                        </span>
                      </div>
                      <button onClick={() => setUploadedDocs(prev => prev.filter((_, i) => i !== index))} className="text-red-600 hover:text-red-700 text-sm">
                        Remove
                      </button>
                    </div>)}
                </div>}

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-yellow-800 dark:text-yellow-200">
                    <p className="font-semibold mb-1">Review Time</p>
                    <p>
                      Verification typically takes 1-3 business days. You'll be
                      notified once your request is reviewed.
                    </p>
                  </div>
                </div>
              </div>
            </div>}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex gap-3">
          {step > 1 && <Button variant="ghost" onClick={() => setStep(step - 1)} fullWidth>
              Back
            </Button>}
          {step < (isPromoter ? 3 : 2) ? <Button onClick={() => setStep(step + 1)} fullWidth>
              Next
            </Button> : <Button onClick={handleSubmit} disabled={uploadedDocs.length === 0} fullWidth>
              Submit Verification Request
            </Button>}
        </div>
      </div>
    </div>;
}