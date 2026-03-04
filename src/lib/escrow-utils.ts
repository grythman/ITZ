
/**
 * @fileOverview Escrow and Commission Utilities
 */

export const PLATFORM_COMMISSION_RATE = 0.12;

/**
 * Calculates the platform fee and freelancer net amount.
 * @param amount The total budget amount.
 */
export function calculateEscrowBreakdown(amount: number) {
  const platformFee = Math.round(amount * PLATFORM_COMMISSION_RATE * 100) / 100;
  const freelancerAmount = amount - platformFee;
  
  return {
    platformFee,
    freelancerAmount
  };
}
