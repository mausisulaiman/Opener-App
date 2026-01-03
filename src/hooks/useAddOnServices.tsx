import React, { useState } from 'react';
export interface AddOnService {
  id: string;
  name: string;
  description: string;
  price: number;
  priceRange?: {
    min: number;
    max: number;
  };
  category: 'epk' | 'press_kit' | 'priority_review';
  deliveryTime: string;
  features: string[];
  popular?: boolean;
}
export interface ServiceOrder {
  id: string;
  userId: string;
  serviceId: string;
  serviceName: string;
  price: number;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  orderDate: Date;
  completionDate?: Date;
  deliverables?: string[];
  notes?: string;
}
export const ADD_ON_SERVICES: AddOnService[] = [
// EPK Design Services
{
  id: 'epk_basic',
  name: 'Basic EPK Design',
  description: 'Professional one-page EPK with essential information',
  price: 149,
  category: 'epk',
  deliveryTime: '3-5 business days',
  features: ['One-page professional layout', 'Bio, photos, and music links', 'Social media integration', 'PDF and web-ready formats', '1 round of revisions']
}, {
  id: 'epk_premium',
  name: 'Premium EPK Design',
  description: 'Multi-page EPK with advanced features and branding',
  price: 249,
  category: 'epk',
  deliveryTime: '5-7 business days',
  features: ['Multi-page custom design', 'Full branding package', 'Press quotes and testimonials', 'Video integration', 'Interactive elements', '3 rounds of revisions', 'Social media graphics included'],
  popular: true
}, {
  id: 'epk_deluxe',
  name: 'Deluxe EPK Package',
  description: 'Complete EPK with custom website and promotional materials',
  price: 299,
  priceRange: {
    min: 299,
    max: 499
  },
  category: 'epk',
  deliveryTime: '7-10 business days',
  features: ['Everything in Premium', 'Custom EPK website', 'Press release template', 'Email signature design', 'Promotional one-sheet', 'Unlimited revisions', 'Priority support']
},
// Press Kit Review
{
  id: 'press_kit_review',
  name: 'Press Kit Review & Optimization',
  description: 'Expert review and optimization of your existing press materials',
  price: 99,
  category: 'press_kit',
  deliveryTime: '2-3 business days',
  features: ['Comprehensive review of materials', 'Detailed feedback document', 'Industry best practices', 'Content optimization suggestions', 'Design improvement recommendations', '30-minute consultation call']
},
// Priority Application Review
{
  id: 'priority_review_single',
  name: 'Priority Application Review',
  description: 'Fast-track your application to the top of the queue',
  price: 29,
  category: 'priority_review',
  deliveryTime: 'Within 24 hours',
  features: ['Application reviewed within 24 hours', 'Highlighted to promoter', 'Read receipt notification', 'Priority badge on application']
}, {
  id: 'priority_review_bundle_5',
  name: 'Priority Review Bundle (5)',
  description: 'Save 20% with a bundle of 5 priority reviews',
  price: 116,
  category: 'priority_review',
  deliveryTime: 'Within 24 hours each',
  features: ['5 priority application reviews', 'Use anytime within 90 days', 'All priority review benefits', 'Save $29 vs individual'],
  popular: true
}];
export function useAddOnServices() {
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const purchaseService = async (userId: string, serviceId: string, notes?: string): Promise<ServiceOrder> => {
    const service = ADD_ON_SERVICES.find(s => s.id === serviceId);
    if (!service) throw new Error('Service not found');
    const newOrder: ServiceOrder = {
      id: Date.now().toString(),
      userId,
      serviceId,
      serviceName: service.name,
      price: service.price,
      status: 'pending',
      orderDate: new Date(),
      notes
    };
    setOrders(prev => [...prev, newOrder]);
    return newOrder;
  };
  const getUserOrders = (userId: string): ServiceOrder[] => {
    return orders.filter(o => o.userId === userId);
  };
  const updateOrderStatus = (orderId: string, status: ServiceOrder['status'], deliverables?: string[]) => {
    setOrders(prev => prev.map(order => order.id === orderId ? {
      ...order,
      status,
      deliverables,
      completionDate: status === 'completed' ? new Date() : order.completionDate
    } : order));
  };
  return {
    services: ADD_ON_SERVICES,
    orders,
    purchaseService,
    getUserOrders,
    updateOrderStatus
  };
}