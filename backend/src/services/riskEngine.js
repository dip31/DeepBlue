/**
 * riskEngine.js
 * 
 * COMPOSITE RISK SCORING ENGINE
 * 
 * Combines 6 feature categories into a personalized risk score.
 * 
 * DESIGN PRINCIPLES:
 * 1. PERSONALIZED: Uses user baselines, not global thresholds
 * 2. COMPOSITE: 6 weighted categories, no single feature dominates
 * 3. EXPLAINABLE: Every risk decision has reason codes + explanation
 * 4. ACTIONABLE: Maps to 3 actions (ALLOW, WARN, DELAY)
 * 
 * FORMULA:
 *   composite_score = Σ(category_score × category_weight)
 *   final_score = composite_score × (1 + vulnerability_amplification)
 *   
 * WEIGHTS (sum = 1.0):
 *   Payee:        0.25  (Know this person?)
 *   Amount:       0.20  (Amount too high?)
 *   Urgency:      0.15  (Why the rush?)
 *   Intent:       0.15  (What am I sending for?)
 *   Hesitation:   0.10  (Am I doubting?)
 *   Vulnerability: 0.15 (Can I afford loss? + amplifies final)
 */

const { extractTransactionFeatures } = require('./featureExtractor');

/**
 * Calculate composite risk score and risk level
 * 
 * @param {object} transactionData
 * @returns {object} {
 *   risk_level: 'LOW' | 'MEDIUM' | 'HIGH',
 *   risk_score: 0-10 (display scale),
 *   composite_score: 0-1 (internal scale),
 *   action: 'ALLOW' | 'WARN' | 'DELAY',
 *   reason_codes: [...],
 *   category_scores: { payee, amount, urgency, intent, hesitation, vulnerability },
 *   explanation: 'Human-readable reasons'
 * }
 */
async function calculateRiskLevel(transactionData) {
  const {
    user_id,
    amount,
    payee_id,
    intent_type,
    behavioral_signals = {}
  } = transactionData;

  // Extract all features
  const extracted = await extractTransactionFeatures(
    user_id,
    { amount, payee_id, intent_type },
    behavioral_signals
  );

  const { features, userProfile } = extracted;
  const reasons = [];
  const scores = {};

  // --- CATEGORY 1: PAYEE-BASED RISK (Weight: 0.25) ---
  // Question: Do I know this person?
  // Rationale: Paying to unknown recipients is a major scam indicator
  // Max Score: 1.0 | Typical Range: 0.0-0.8
  let payeeScore = 0;
  
  if (features.payee.is_new_payee) {
    payeeScore += 0.4; // New payee is high-risk
    reasons.push('new_payee');
  } else if (features.payee.payee_trust_score < 0.3) {
    payeeScore += 0.3;
    reasons.push('low_trust_payee');
  } else if (features.payee.payee_trust_score < 0.7) {
    payeeScore += 0.15;
    reasons.push('medium_trust_payee');
  }

  // New payee + individual + risky intent = extra risk (OLX/QR scams)
  if (features.payee.is_new_payee && features.payee.payee_is_individual && features.intent.is_risky_intent) {
    payeeScore = Math.min(payeeScore + 0.2, 1.0);
    reasons.push('new_individual_risky_intent');
  }

  scores.payee = Math.min(payeeScore, 1.0);

  // --- CATEGORY 2: AMOUNT-BASED RISK (Weight: 0.25) ---
  // Question: Is this amount too high for me?
  // Rationale: Amount deviations from personal baseline signal unusual behavior
  // Max Score: 1.0 | Typical Range: 0.0-0.7
  let amountScore = 0;

  // Check if this is the largest transaction ever
  if (features.amount.is_largest_ever) {
    amountScore += 0.35; // Increased from 0.3
    reasons.push('largest_transaction_ever');
  }

  // Amount deviation from personal average (personalized risk)
  const amountRatio = features.amount.amount_vs_avg_ratio;
  if (amountRatio > 10) {
    // 10x+ average = extreme spike
    amountScore += 0.5;
    reasons.push('extreme_amount_deviation');
  } else if (amountRatio > 5) {
    // 5-10x average = very high spike
    amountScore += 0.4;
    reasons.push('very_high_amount_spike');
  } else if (amountRatio > 3) {
    // 3-5x average = significant spike
    amountScore += 0.25;
    reasons.push('significant_amount_spike');
  } else if (amountRatio > 2) {
    // 2-3x average = moderate spike
    amountScore += 0.15;
    reasons.push('moderate_amount_spike');
  }

  // Check if amount is near historical maximum
  if (features.amount.near_max) {
    amountScore += 0.15;
    reasons.push('amount_near_max');
  }

  // Escalation detection: Check if recent transactions show increasing amounts
  // This is a scam pattern where fraudsters test with small amounts then escalate
  if (userProfile.context?.recent_transactions_count_24h >= 2) {
    const recentAvg = userProfile.context.recent_transactions_sum_24h / 
                     userProfile.context.recent_transactions_count_24h;
    const currentAmount = features.amount.amount_value;
    
    if (currentAmount > recentAvg * 2) {
      amountScore += 0.2;
      reasons.push('amount_escalation_pattern');
    }
  }

  scores.amount = Math.min(amountScore, 1.0);

  // --- CATEGORY 3: TIME & URGENCY RISK (Weight: 0.15) ---
  // Question: Why the rush? Is someone pressuring me?
  // Rationale: Scammers create artificial urgency; velocity patterns signal fraud
  // Max Score: 1.0 | Typical Range: 0.0-0.6
  let urgencyScore = 0;

  if (features.time_urgency.is_unusual_hour && userProfile.user_type !== 'HEAVY') {
    urgencyScore += 0.2;
    reasons.push('unusual_hour');
  }

  if (features.time_urgency.rapid_succession) {
    urgencyScore += 0.25;
    reasons.push('rapid_transaction_velocity');
  }

  if (features.time_urgency.confirmation_faster_than_baseline) {
    // User confirmed faster than usual = scam pressure (no time to think)
    urgencyScore += 0.15;
    reasons.push('rushed_confirmation');
  }

  scores.urgency = Math.min(urgencyScore, 1.0);

  // --- CATEGORY 4: INTENT-BASED RISK (Weight: 0.15) ---
  // Question: What am I sending money for?
  // Rationale: Certain intents (refunds, purchases) have higher scam rates
  // Max Score: 1.0 | Typical Range: 0.0-0.5
  let intentScore = 0;

  if (features.intent.intent_mismatch) {
    intentScore += 0.15;
    reasons.push('intent_mismatch');
  }

  if (features.intent.is_risky_intent) {
    intentScore += 0.1;
    reasons.push('risky_intent_type');
  }

  // New payee + refund intent = potential refund scam
  if (features.intent.is_refund && features.payee.is_new_payee) {
    intentScore += 0.2;
    reasons.push('refund_to_new_payee');
  }

  if (features.intent.intent_mismatch_count > 2) {
    intentScore += 0.15;
    reasons.push('intent_pattern_mismatch');
  }

  scores.intent = Math.min(intentScore, 1.0);

  // --- CATEGORY 5: HESITATION & CONFUSION RISK (Weight: 0.10) ---
  // Question: Am I hesitating? Does something feel off?
  // Rationale: User doubt (edits, delays) indicates internal alarm bells
  // Max Score: 1.0 | Typical Range: 0.0-0.4
  let hesitationScore = 0;

  if (features.hesitation.excessive_edits) {
    hesitationScore += 0.2;
    reasons.push('excessive_amount_edits');
  }

  if (features.hesitation.unusual_hesitation) {
    hesitationScore += 0.2;
    reasons.push('unusual_confirmation_delay');
  }

  scores.hesitation = Math.min(hesitationScore, 1.0);

  // --- CATEGORY 6: VULNERABILITY & AMPLIFICATION RISK (Weight: 0.15) ---
  // Question: Can I afford the loss? Am I being targeted because I'm vulnerable?
  // Rationale: Risk amplifies when user is new/inexperienced. Acts as force multiplier
  // Amplification: Composite score ×(1 + vulnerability_score × 0.5)
  // Max Score: 1.0 | Typical Range: 0.0-0.8
  let vulnerabilityScore = 0;

  if (features.vulnerability.is_new_user) {
    // NEW users are much more vulnerable to scams
    vulnerabilityScore += 0.3;
    reasons.push('new_user');
  } else if (features.vulnerability.is_low_experience) {
    vulnerabilityScore += 0.15;
    reasons.push('low_experience_user');
  }

  if (features.vulnerability.cooling_off_enabled) {
    // Already in high-alert mode
    vulnerabilityScore += 0.1;
    reasons.push('cooling_off_active');
  }

  if (features.vulnerability.ignored_warnings_count > 1) {
    // User has previously ignored warnings = more susceptible
    vulnerabilityScore += 0.15;
    reasons.push('history_ignoring_warnings');
  }

  scores.vulnerability = Math.min(vulnerabilityScore, 1.0);

  // --- COMPOSITE RISK CALCULATION & AMPLIFICATION ---
  // Formula: Σ(category_score × weight) × (1 + vulnerability_score × 0.5)
  // This is personalized to each user - no fixed global thresholds
  // Single categories cannot dominate (max weight 0.25 = payee still only 25% of score)
  // Vulnerability acts as force multiplier (+50% per point of vulnerability) for new/inexperienced users
  const weights = {
    payee: 0.30,        // Payee trust is MOST critical (30%) - increased from 0.25
    amount: 0.25,       // Amount deviation matters (25%) - increased from 0.20
    urgency: 0.15,      // Time pressure is a scam tactic (15%)
    intent: 0.10,       // Intent mismatches are suspicious (10%) - reduced from 0.15
    hesitation: 0.10,   // Behavioral confusion (10%) - reduced from 0.10
    vulnerability: 0.10 // User vulnerability amplifies risk (10%) - reduced from 0.15
  };

  let compositeScore =
    (scores.payee * weights.payee) +
    (scores.amount * weights.amount) +
    (scores.urgency * weights.urgency) +
    (scores.intent * weights.intent) +
    (scores.hesitation * weights.hesitation) +
    (scores.vulnerability * weights.vulnerability);

  // Apply vulnerability amplification (vulnerable users get higher risk)
  // Vulnerability acts as a force multiplier, not a score itself
  const vulnAmplification = features.vulnerability.vulnerability_score;
  compositeScore = Math.min(compositeScore * (1 + vulnAmplification * 0.5), 1.0);

  // Map score to risk level
  let riskLevel;
  let riskScore; // 0-10 scale for display
  
  if (compositeScore < 0.3) {
    riskLevel = 'LOW';
    riskScore = Math.round(compositeScore * 10);
  } else if (compositeScore < 0.6) {
    riskLevel = 'MEDIUM';
    riskScore = Math.round(compositeScore * 10);
  } else {
    riskLevel = 'HIGH';
    riskScore = Math.round(compositeScore * 10);
  }

  // Determine action
  let action;
  if (riskLevel === 'LOW') {
    action = 'ALLOW';
  } else if (riskLevel === 'MEDIUM') {
    action = 'WARN';
  } else {
    action = 'DELAY'; // HIGH: show strong alert + short delay
  }

  return {
    risk_level: riskLevel,
    risk_score: riskScore,
    composite_score: compositeScore,
    action,
    reason_codes: [...new Set(reasons)], // Remove duplicates
    category_scores: scores,
    explanation: buildRiskExplanation(riskLevel, reasons, features)
  };
}

/**
 * Build human-readable explanation of risk factors.
 */
function buildRiskExplanation(riskLevel, reasons, features) {
  const explanations = {
    'new_payee': 'First transaction with this recipient',
    'low_trust_payee': 'Recipient has limited transaction history',
    'new_individual_risky_intent': 'New individual recipient + risky transaction type',
    'largest_transaction_ever': 'Largest amount you\'ve ever sent',
    'extreme_amount_deviation': 'Amount is 10x+ your typical transaction',
    'very_high_amount_spike': 'Amount is 5-10x your typical transaction',
    'extreme_amount_spike': 'Amount is 5x+ your typical transaction',
    'significant_amount_spike': 'Amount is 3x+ your typical transaction',
    'moderate_amount_spike': 'Amount is 2x+ your typical transaction',
    'amount_near_max': 'Amount approaching your maximum',
    'amount_escalation_pattern': 'Amount increasing rapidly across recent transactions',
    'unusual_hour': 'Transaction at unusual time for you',
    'rapid_transaction_velocity': 'Multiple transactions in short time',
    'rushed_confirmation': 'Confirmed faster than your usual pace',
    'intent_mismatch': 'Intent doesn\'t match your typical patterns',
    'risky_intent_type': 'Transaction type with higher scam association',
    'refund_to_new_payee': 'Refund to recipient you\'ve never paid before',
    'intent_pattern_mismatch': 'Significant deviation from intent history',
    'excessive_amount_edits': 'Edited amount multiple times',
    'unusual_confirmation_delay': 'Paused longer than usual before confirming',
    'new_user': 'You\'re new to this platform',
    'low_experience_user': 'Limited transaction history',
    'cooling_off_active': 'High-alert mode is enabled',
    'history_ignoring_warnings': 'You\'ve previously proceeded with flagged transactions'
  };

  return reasons
    .slice(0, 3) // Top 3 reasons
    .map(r => explanations[r] || r)
    .join('; ');
}

module.exports = {
  calculateRiskLevel
};
