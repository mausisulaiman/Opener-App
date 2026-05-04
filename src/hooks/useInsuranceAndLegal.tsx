import React, { useState } from 'react';
export interface InsurancePolicy {
  id: string;
  bookingId: string;
  type: 'cancellation' | 'equipment' | 'liability';
  userId: string;
  premium: number;
  coverage: number;
  status: 'active' | 'expired' | 'claimed';
  purchasedAt: Date;
  expiresAt: Date;
  claimFiled?: Date;
  claimAmount?: number;
  claimStatus?: 'pending' | 'approved' | 'denied';
}
export interface ContractReview {
  id: string;
  userId: string;
  contractText: string;
  reviewType: 'ai' | 'legal';
  status: 'pending' | 'in_review' | 'completed';
  submittedAt: Date;
  completedAt?: Date;
  findings: ContractFinding[];
  cost: number;
  reviewer?: string;
}
export interface ContractFinding {
  severity: 'critical' | 'warning' | 'info';
  category: 'payment' | 'cancellation' | 'liability' | 'rights' | 'other';
  issue: string;
  recommendation: string;
  clauseText?: string;
}
export interface GeneratedContract {
  id: string;
  type: 'performance' | 'venue_rental' | 'equipment_rental' | 'collaboration';
  parties: {
    artist?: string;
    venue?: string;
    promoter?: string;
  };
  terms: {
    date: string;
    compensation: number;
    deposit?: number;
    cancellationPolicy: string;
    equipmentProvided: string[];
    liabilityTerms: string;
  };
  generatedAt: Date;
  signedBy: string[];
  status: 'draft' | 'pending_signatures' | 'signed' | 'executed';
}
export interface DisputeMediation {
  id: string;
  disputeId: string;
  type: 'ai' | 'human';
  status: 'analyzing' | 'recommendation_ready' | 'mediation_scheduled' | 'resolved';
  aiAnalysis?: {
    summary: string;
    faultAssessment: {
      party: string;
      percentage: number;
      reasoning: string;
    }[];
    recommendedResolution: string;
    confidence: number;
  };
  humanMediator?: {
    name: string;
    scheduledDate?: Date;
  };
  resolution?: {
    outcome: string;
    agreedBy: string[];
    finalizedAt: Date;
  };
}
export const INSURANCE_PRODUCTS = {
  cancellation: {
    name: 'Cancellation Insurance',
    description: 'Protects against financial loss if show is cancelled',
    basePremium: 5,
    premiumPercentage: 0.02,
    maxPremium: 50,
    coverage: (bookingAmount: number) => bookingAmount * 0.8,
    icon: '🛡️'
  },
  equipment: {
    name: 'Equipment Insurance',
    description: 'Covers damage or theft of musical equipment',
    basePremium: 15,
    premiumPercentage: 0.01,
    maxPremium: 100,
    coverage: (equipmentValue: number) => equipmentValue,
    icon: '🎸'
  },
  liability: {
    name: 'Liability Coverage',
    description: 'Protects venue against property damage or injury',
    basePremium: 25,
    premiumPercentage: 0.015,
    maxPremium: 200,
    coverage: () => 1000000,
    icon: '⚖️'
  }
};
export const CONTRACT_SERVICES = {
  ai_review: {
    name: 'AI Contract Review',
    description: 'Instant automated contract analysis',
    price: 29,
    turnaround: 'Instant',
    features: ['Automated clause analysis', 'Risk assessment', 'Red flag detection', 'Plain English summary']
  },
  legal_review: {
    name: 'Legal Professional Review',
    description: 'Human attorney contract review',
    price: 99,
    turnaround: '24-48 hours',
    features: ['Attorney review', 'Detailed recommendations', 'Negotiation suggestions', 'Legal opinion letter']
  },
  contract_generation: {
    name: 'Contract Generation',
    description: 'AI-powered custom contract creation',
    price: 49,
    turnaround: 'Instant',
    features: ['Custom contract templates', 'State-specific clauses', 'E-signature ready', 'Unlimited revisions']
  }
};
export function useInsuranceAndLegal() {
  const [policies, setPolicies] = useState<InsurancePolicy[]>([]);
  const [contractReviews, setContractReviews] = useState<ContractReview[]>([]);
  const [generatedContracts, setGeneratedContracts] = useState<GeneratedContract[]>([]);
  const [disputeMediations, setDisputeMediations] = useState<DisputeMediation[]>([]);
  // Calculate insurance premium
  const calculatePremium = (type: keyof typeof INSURANCE_PRODUCTS, value: number): number => {
    const product = INSURANCE_PRODUCTS[type];
    const calculated = product.basePremium + value * product.premiumPercentage;
    return Math.min(calculated, product.maxPremium);
  };
  // Purchase insurance
  const purchaseInsurance = async (bookingId: string, type: keyof typeof INSURANCE_PRODUCTS, userId: string, value: number): Promise<InsurancePolicy> => {
    const premium = calculatePremium(type, value);
    const coverage = INSURANCE_PRODUCTS[type].coverage(value);
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + 1); // 1 month coverage
    const policy: InsurancePolicy = {
      id: Date.now().toString(),
      bookingId,
      type,
      userId,
      premium,
      coverage,
      status: 'active',
      purchasedAt: new Date(),
      expiresAt
    };
    setPolicies(prev => [...prev, policy]);
    return policy;
  };
  // File insurance claim
  const fileInsuranceClaim = async (policyId: string, claimAmount: number, evidence: string): Promise<boolean> => {
    setPolicies(prev => prev.map(p => p.id === policyId ? {
      ...p,
      claimFiled: new Date(),
      claimAmount,
      claimStatus: 'pending' as const
    } : p));
    // Simulate claim processing
    setTimeout(() => {
      setPolicies(prev => prev.map(p => p.id === policyId ? {
        ...p,
        claimStatus: 'approved' as const,
        status: 'claimed' as const
      } : p));
    }, 3000);
    return true;
  };
  // Submit contract for review
  const submitContractReview = async (userId: string, contractText: string, reviewType: 'ai' | 'legal'): Promise<ContractReview> => {
    const service = reviewType === 'ai' ? CONTRACT_SERVICES.ai_review : CONTRACT_SERVICES.legal_review;
    const review: ContractReview = {
      id: Date.now().toString(),
      userId,
      contractText,
      reviewType,
      status: 'pending',
      submittedAt: new Date(),
      findings: [],
      cost: service.price
    };
    setContractReviews(prev => [...prev, review]);
    // Simulate AI analysis
    if (reviewType === 'ai') {
      setTimeout(() => {
        const findings = analyzeContractWithAI(contractText);
        setContractReviews(prev => prev.map(r => r.id === review.id ? {
          ...r,
          status: 'completed' as const,
          completedAt: new Date(),
          findings
        } : r));
      }, 2000);
    }
    return review;
  };
  // AI contract analysis
  const analyzeContractWithAI = (contractText: string): ContractFinding[] => {
    const findings: ContractFinding[] = [];
    // Simulate AI analysis
    if (contractText.toLowerCase().includes('non-refundable')) {
      findings.push({
        severity: 'warning',
        category: 'payment',
        issue: 'Non-refundable deposit clause detected',
        recommendation: 'Consider negotiating partial refund terms for cancellations beyond your control',
        clauseText: 'Deposit is non-refundable under all circumstances'
      });
    }
    if (!contractText.toLowerCase().includes('insurance') && !contractText.toLowerCase().includes('liability')) {
      findings.push({
        severity: 'critical',
        category: 'liability',
        issue: 'No liability or insurance provisions found',
        recommendation: 'Add liability insurance requirements and indemnification clauses'
      });
    }
    if (!contractText.toLowerCase().includes('cancellation')) {
      findings.push({
        severity: 'critical',
        category: 'cancellation',
        issue: 'No cancellation policy specified',
        recommendation: 'Define clear cancellation terms including notice periods and penalties'
      });
    }
    if (contractText.toLowerCase().includes('all rights') || contractText.toLowerCase().includes('exclusive rights')) {
      findings.push({
        severity: 'warning',
        category: 'rights',
        issue: 'Broad rights assignment detected',
        recommendation: 'Clarify specific rights being granted and retain ownership of recordings'
      });
    }
    findings.push({
      severity: 'info',
      category: 'other',
      issue: 'Contract appears to be standard performance agreement',
      recommendation: 'Ensure all key terms (date, time, compensation, equipment) are clearly specified'
    });
    return findings;
  };
  // Generate contract
  const generateContract = async (type: GeneratedContract['type'], parties: GeneratedContract['parties'], terms: GeneratedContract['terms']): Promise<GeneratedContract> => {
    const contract: GeneratedContract = {
      id: Date.now().toString(),
      type,
      parties,
      terms,
      generatedAt: new Date(),
      signedBy: [],
      status: 'draft'
    };
    setGeneratedContracts(prev => [...prev, contract]);
    return contract;
  };
  // Start AI dispute mediation
  const startAIMediation = async (disputeId: string): Promise<DisputeMediation> => {
    const mediation: DisputeMediation = {
      id: Date.now().toString(),
      disputeId,
      type: 'ai',
      status: 'analyzing'
    };
    setDisputeMediations(prev => [...prev, mediation]);
    // Simulate AI analysis
    setTimeout(() => {
      setDisputeMediations(prev => prev.map(m => m.id === mediation.id ? {
        ...m,
        status: 'recommendation_ready' as const,
        aiAnalysis: {
          summary: 'Based on the evidence provided, this appears to be a miscommunication regarding show time and equipment requirements.',
          faultAssessment: [{
            party: 'Promoter',
            percentage: 60,
            reasoning: 'Failed to provide clear load-in time and equipment list as specified in contract'
          }, {
            party: 'Artist',
            percentage: 40,
            reasoning: 'Did not confirm details 48 hours before show as per standard practice'
          }],
          recommendedResolution: 'Partial refund of 50% deposit to artist, with both parties agreeing to clearer communication protocols for future bookings',
          confidence: 85
        }
      } : m));
    }, 3000);
    return mediation;
  };
  // Get user policies
  const getUserPolicies = (userId: string): InsurancePolicy[] => {
    return policies.filter(p => p.userId === userId);
  };
  // Get user contract reviews
  const getUserContractReviews = (userId: string): ContractReview[] => {
    return contractReviews.filter(r => r.userId === userId);
  };
  return {
    policies,
    contractReviews,
    generatedContracts,
    disputeMediations,
    calculatePremium,
    purchaseInsurance,
    fileInsuranceClaim,
    submitContractReview,
    generateContract,
    startAIMediation,
    getUserPolicies,
    getUserContractReviews,
    INSURANCE_PRODUCTS,
    CONTRACT_SERVICES
  };
}