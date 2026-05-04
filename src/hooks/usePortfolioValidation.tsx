import React, { useCallback, useState } from 'react';
import { mockPortfolioCompleteness, PortfolioCompleteness, portfolioRequirements, calculateCompleteness, getMinimumRequirements, getOptionalRequirements } from '../data/mockPortfolioRequirements';
export function usePortfolioValidation() {
  const [completeness, setCompleteness] = useState<PortfolioCompleteness[]>(mockPortfolioCompleteness);
  const getCompleteness = useCallback((userId: string) => {
    return completeness.find(c => c.userId === userId);
  }, [completeness]);
  const validatePortfolio = useCallback((user: any): PortfolioCompleteness => {
    return calculateCompleteness(user);
  }, []);
  const canUserApply = useCallback((userId: string) => {
    const userCompleteness = getCompleteness(userId);
    if (!userCompleteness) return false;
    return userCompleteness.canApply;
  }, [getCompleteness]);
  const getRequirements = useCallback(() => {
    return portfolioRequirements;
  }, []);
  const getMinimumReqs = useCallback(() => {
    return getMinimumRequirements();
  }, []);
  const getOptionalReqs = useCallback(() => {
    return getOptionalRequirements();
  }, []);
  const updateCompleteness = useCallback((userId: string, user: any) => {
    const newCompleteness = calculateCompleteness(user);
    setCompleteness(prev => {
      const existing = prev.find(c => c.userId === userId);
      if (existing) {
        return prev.map(c => c.userId === userId ? newCompleteness : c);
      }
      return [...prev, newCompleteness];
    });
    return newCompleteness;
  }, []);
  return {
    completeness,
    getCompleteness,
    validatePortfolio,
    canUserApply,
    getRequirements,
    getMinimumReqs,
    getOptionalReqs,
    updateCompleteness
  };
}