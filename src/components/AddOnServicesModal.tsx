import React, { useState } from 'react';
import { X, FileText, CheckCircle2, Zap, Star, Clock, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { useAddOnServices, AddOnService } from '../hooks/useAddOnServices';
interface AddOnServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  initialCategory?: 'epk' | 'press_kit' | 'priority_review';
  onSuccess?: () => void;
}
export function AddOnServicesModal({
  isOpen,
  onClose,
  userId,
  initialCategory,
  onSuccess
}: AddOnServicesModalProps) {
  const {
    services,
    purchaseService
  } = useAddOnServices();
  const [selectedService, setSelectedService] = useState<AddOnService | null>(null);
  const [notes, setNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'epk' | 'press_kit' | 'priority_review'>(initialCategory || 'epk');
  const filteredServices = services.filter(s => s.category === activeCategory);
  const handlePurchase = async () => {
    if (!selectedService) return;
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    await purchaseService(userId, selectedService.id, notes);
    setIsProcessing(false);
    if (onSuccess) onSuccess();
    onClose();
  };
  const getCategoryInfo = (category: string) => {
    const info = {
      epk: {
        icon: FileText,
        title: 'EPK Design Services',
        description: 'Professional electronic press kits designed by industry experts'
      },
      press_kit: {
        icon: Star,
        title: 'Press Kit Review',
        description: 'Expert feedback to optimize your existing materials'
      },
      priority_review: {
        icon: Zap,
        title: 'Priority Application Review',
        description: 'Fast-track your applications to get noticed faster'
      }
    };
    return info[category as keyof typeof info];
  };
  if (!isOpen) return null;
  const categoryInfo = getCategoryInfo(activeCategory);
  const Icon = categoryInfo.icon;
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-5xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-t-2xl z-10">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors text-white">
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Add-On Services</h2>
              <p className="text-indigo-100">
                Professional services to boost your career
              </p>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 px-6 bg-gray-50 dark:bg-gray-900/50">
          <button onClick={() => setActiveCategory('epk')} className={`px-4 py-3 text-sm font-medium transition-colors relative ${activeCategory === 'epk' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              EPK Design
            </div>
            {activeCategory === 'epk' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveCategory('press_kit')} className={`px-4 py-3 text-sm font-medium transition-colors relative ${activeCategory === 'press_kit' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Press Kit Review
            </div>
            {activeCategory === 'press_kit' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveCategory('priority_review')} className={`px-4 py-3 text-sm font-medium transition-colors relative ${activeCategory === 'priority_review' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Priority Review
            </div>
            {activeCategory === 'priority_review' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>
        </div>

        {/* Services Grid */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              {categoryInfo.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {categoryInfo.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {filteredServices.map(service => <Card key={service.id} className={`p-5 cursor-pointer transition-all relative ${selectedService?.id === service.id ? 'ring-2 ring-indigo-600 shadow-lg scale-105' : 'hover:shadow-md'} ${service.popular ? 'border-indigo-500 dark:border-indigo-600' : ''}`} onClick={() => setSelectedService(service)}>
                {service.popular && <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none text-xs">
                    Most Popular
                  </Badge>}

                <div className="mb-4">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                    {service.name}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                    {service.description}
                  </p>

                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      ${service.price}
                    </span>
                    {service.priceRange && <span className="text-sm text-gray-500 dark:text-gray-400">
                        - ${service.priceRange.max}
                      </span>}
                  </div>

                  <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <Clock className="w-3 h-3" />
                    {service.deliveryTime}
                  </div>
                </div>

                <ul className="space-y-1.5 mb-4">
                  {service.features.map((feature, i) => <li key={i} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="w-3 h-3 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>)}
                </ul>

                {selectedService?.id === service.id && <div className="mt-3 p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-center">
                    <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                      Selected
                    </p>
                  </div>}
              </Card>)}
          </div>

          {/* Notes Section */}
          {selectedService && <div className="mb-6 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Additional Notes (Optional)
              </label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any specific requirements or preferences..." className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 text-sm" rows={3} />
            </div>}
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              💳 Secure payment • Professional delivery
            </p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handlePurchase} disabled={!selectedService || isProcessing} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none min-w-[160px]">
                {isProcessing ? 'Processing...' : selectedService ? `Purchase $${selectedService.price}` : 'Select Service'}
                {!isProcessing && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>;
}