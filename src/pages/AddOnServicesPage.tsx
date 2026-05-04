import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Star, Zap, Clock, CheckCircle, Package, Plus } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { AddOnServicesModal } from '../components/AddOnServicesModal';
import { useAddOnServices } from '../hooks/useAddOnServices';
import { useAuth } from '../hooks/useAuth';
export function AddOnServicesPage() {
  const {
    user
  } = useAuth();
  const {
    services,
    getUserOrders
  } = useAddOnServices();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialCategory, setInitialCategory] = useState<'epk' | 'press_kit' | 'priority_review'>('epk');
  const userOrders = user ? getUserOrders(user.id) : [];
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            In Progress
          </Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
            Pending
          </Badge>;
      case 'cancelled':
        return <Badge variant="outline">Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };
  const handleOpenModal = (category: 'epk' | 'press_kit' | 'priority_review') => {
    setInitialCategory(category);
    setIsModalOpen(true);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Add-On Services
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Boost your career with expert services from industry professionals
          </p>
        </div>

        {/* Service Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-900/50">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              EPK Design
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Professional electronic press kits designed by industry experts.
              Stand out to promoters and venues.
            </p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
              $149-299
            </p>
            <Button fullWidth onClick={() => handleOpenModal('epk')} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
              View EPK Services
            </Button>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border-amber-200 dark:border-amber-900/50">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <Star className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Press Kit Review
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Expert feedback and optimization for your existing press
              materials. Get industry insights.
            </p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mb-4">
              $99
            </p>
            <Button fullWidth onClick={() => handleOpenModal('press_kit')} className="bg-gradient-to-r from-amber-500 to-orange-600 text-white border-none">
              Get Expert Review
            </Button>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200 dark:border-green-900/50">
            <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Priority Review
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Fast-track your applications. Get reviewed within 24 hours and
              stand out to promoters.
            </p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-4">
              $29
            </p>
            <Button fullWidth onClick={() => handleOpenModal('priority_review')} className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-none">
              Get Priority Status
            </Button>
          </Card>
        </div>

        {/* Active Orders */}
        {userOrders.length > 0 && <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
              <Package className="w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400" />
              Your Orders
            </h2>
            <div className="space-y-4">
              {userOrders.map(order => <Card key={order.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {order.serviceName}
                        </h3>
                        {getStatusBadge(order.status)}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          Ordered{' '}
                          {new Date(order.orderDate).toLocaleDateString()}
                        </div>
                        {order.completionDate && <div className="flex items-center">
                            <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                            Completed{' '}
                            {new Date(order.completionDate).toLocaleDateString()}
                          </div>}
                      </div>
                      {order.notes && <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                          <strong>Notes:</strong> {order.notes}
                        </p>}
                      {order.deliverables && order.deliverables.length > 0 && <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg">
                          <p className="text-sm font-medium text-green-900 dark:text-green-100 mb-2">
                            Deliverables:
                          </p>
                          <ul className="space-y-1">
                            {order.deliverables.map((item, i) => <li key={i} className="text-sm text-green-700 dark:text-green-300 flex items-center">
                                <CheckCircle className="w-3 h-3 mr-2" />
                                {item}
                              </li>)}
                          </ul>
                        </div>}
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                        Amount
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        ${order.price}
                      </p>
                    </div>
                  </div>
                </Card>)}
            </div>
          </div>}

        {/* CTA Section */}
        <Card className="p-8 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Level Up Your Career?
            </h2>
            <p className="text-indigo-100 mb-6 text-lg">
              Our professional services are designed to help you stand out and
              book more shows. Work with industry experts who understand what
              promoters are looking for.
            </p>
            <Button size="lg" onClick={() => setIsModalOpen(true)} className="bg-white text-indigo-600 hover:bg-gray-100 border-none shadow-lg">
              <Plus className="w-5 h-5 mr-2" />
              Browse All Services
            </Button>
          </div>
        </Card>
      </main>

      <Footer />

      <AddOnServicesModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} userId={user?.id || ''} initialCategory={initialCategory} onSuccess={() => {
      window.location.reload();
    }} />
    </div>;
}