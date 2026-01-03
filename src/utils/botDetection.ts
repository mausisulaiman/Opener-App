/**
 * Bot Detection Utility
 * Analyzes user behavior patterns to identify potential bot accounts
 */

export interface BotDetectionResult {
  isSuspicious: boolean;
  confidence: number; // 0-100
  flags: string[];
  riskLevel: 'low' | 'medium' | 'high';
}
export interface UserActivity {
  accountAge: number; // days since creation
  applicationCount: number;
  messageCount: number;
  profileCompleteness: number; // 0-100
  lastActiveTime: Date;
  createdAt: Date;
  hasProfilePhoto: boolean;
  hasBio: boolean;
  hasVerifiedEmail: boolean;
  applicationPattern?: {
    averageTimeBetweenApplications: number; // minutes
    applicationTimes: Date[];
  };
  messagePattern?: {
    averageTimeBetweenMessages: number; // minutes
    messageTimes: Date[];
    uniqueRecipients: number;
  };
}

/**
 * Analyzes user activity to detect bot-like behavior
 */
export function detectBotBehavior(activity: UserActivity): BotDetectionResult {
  const flags: string[] = [];
  let suspicionScore = 0;

  // 1. New account with high activity (10 points)
  if (activity.accountAge < 1 && activity.applicationCount > 10) {
    flags.push('High activity on new account');
    suspicionScore += 10;
  }

  // 2. Incomplete profile (15 points)
  if (activity.profileCompleteness < 30) {
    flags.push('Incomplete profile');
    suspicionScore += 15;
  }

  // 3. No profile photo (10 points)
  if (!activity.hasProfilePhoto) {
    flags.push('No profile photo');
    suspicionScore += 10;
  }

  // 4. No bio (10 points)
  if (!activity.hasBio) {
    flags.push('No bio');
    suspicionScore += 10;
  }

  // 5. Unverified email (5 points)
  if (!activity.hasVerifiedEmail) {
    flags.push('Unverified email');
    suspicionScore += 5;
  }

  // 6. Rapid-fire applications (20 points)
  if (activity.applicationPattern) {
    const avgTime = activity.applicationPattern.averageTimeBetweenApplications;
    if (avgTime < 2 && activity.applicationCount > 5) {
      flags.push('Suspiciously fast application rate');
      suspicionScore += 20;
    }
  }

  // 7. Identical time intervals (25 points - strong indicator)
  if (activity.applicationPattern) {
    const times = activity.applicationPattern.applicationTimes;
    if (times.length > 3) {
      const intervals = [];
      for (let i = 1; i < times.length; i++) {
        intervals.push(times[i].getTime() - times[i - 1].getTime());
      }

      // Check if intervals are suspiciously similar (within 10 seconds)
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const allSimilar = intervals.every(interval => Math.abs(interval - avgInterval) < 10000);
      if (allSimilar) {
        flags.push('Robotic timing pattern detected');
        suspicionScore += 25;
      }
    }
  }

  // 8. Mass messaging (15 points)
  if (activity.messagePattern) {
    const {
      messageCount,
      uniqueRecipients,
      averageTimeBetweenMessages
    } = activity.messagePattern;
    if (messageCount > 20 && uniqueRecipients > 15 && averageTimeBetweenMessages < 5) {
      flags.push('Mass messaging behavior');
      suspicionScore += 15;
    }
  }

  // 9. No interaction diversity (10 points)
  if (activity.applicationCount > 10 && activity.messageCount === 0) {
    flags.push('No message interactions');
    suspicionScore += 10;
  }

  // 10. Activity during unusual hours (5 points)
  if (activity.applicationPattern) {
    const nightApplications = activity.applicationPattern.applicationTimes.filter(time => {
      const hour = time.getHours();
      return hour >= 2 && hour <= 5; // 2 AM - 5 AM
    });
    if (nightApplications.length > activity.applicationCount * 0.7) {
      flags.push('Unusual activity hours');
      suspicionScore += 5;
    }
  }

  // Calculate confidence and risk level
  const confidence = Math.min(suspicionScore, 100);
  let riskLevel: 'low' | 'medium' | 'high';
  if (confidence < 30) {
    riskLevel = 'low';
  } else if (confidence < 60) {
    riskLevel = 'medium';
  } else {
    riskLevel = 'high';
  }
  return {
    isSuspicious: confidence >= 50,
    confidence,
    flags,
    riskLevel
  };
}

/**
 * Generates a human-readable report of bot detection results
 */
export function generateBotReport(result: BotDetectionResult): string {
  if (!result.isSuspicious) {
    return 'No suspicious activity detected.';
  }
  const riskEmoji = {
    low: '⚠️',
    medium: '⚠️⚠️',
    high: '🚨'
  };
  return `
${riskEmoji[result.riskLevel]} Bot Detection Alert (${result.confidence}% confidence)

Risk Level: ${result.riskLevel.toUpperCase()}

Suspicious Behaviors Detected:
${result.flags.map(flag => `• ${flag}`).join('\n')}

Recommended Action:
${result.riskLevel === 'high' ? 'Immediate review recommended. Consider temporary suspension pending investigation.' : result.riskLevel === 'medium' ? 'Monitor account closely. Request additional verification if behavior continues.' : 'Flag for review. No immediate action required.'}
  `.trim();
}

/**
 * Mock function to simulate backend bot detection scan
 */
export async function scanForBots(users: any[]): Promise<{
  userId: string;
  result: BotDetectionResult;
}[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return users.map(user => ({
    userId: user.id,
    result: detectBotBehavior({
      accountAge: Math.floor((Date.now() - new Date(user.createdAt || Date.now()).getTime()) / (1000 * 60 * 60 * 24)),
      applicationCount: user.applicationCount || 0,
      messageCount: user.messageCount || 0,
      profileCompleteness: calculateProfileCompleteness(user),
      lastActiveTime: new Date(user.lastActive || Date.now()),
      createdAt: new Date(user.createdAt || Date.now()),
      hasProfilePhoto: !!user.avatar,
      hasBio: !!user.bio && user.bio.length > 20,
      hasVerifiedEmail: user.emailVerified || false
    })
  }));
}
function calculateProfileCompleteness(user: any): number {
  let score = 0;
  if (user.name) score += 15;
  if (user.bio && user.bio.length > 20) score += 20;
  if (user.avatar) score += 15;
  if (user.location) score += 10;
  if (user.genres && user.genres.length > 0) score += 15;
  if (user.socialLinks && Object.keys(user.socialLinks).length > 0) score += 15;
  if (user.emailVerified) score += 10;
  return score;
}