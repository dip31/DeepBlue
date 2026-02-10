/**
 * Model Training Service
 * 
 * Generates training data and trains the Isolation Forest model
 */

const IsolationForest = require('./model');
const fs = require('fs').promises;
const path = require('path');

/**
 * Generate synthetic training data (normal transactions)
 */
function generateSyntheticTrainingData(count = 1000) {
  const data = [];
  const featureNames = [
    'amount_ratio', 'amount_zscore', 'is_new_payee', 'payee_trust_score',
    'payee_payment_count', 'txn_frequency_recent', 'velocity_spike',
    'time_deviation_score', 'is_unusual_hour', 'confirmation_time_ratio',
    'hesitation_score', 'amount_edit_count_ratio', 'intent_risk_score',
    'intent_direction_mismatch', 'user_maturity_flag', 'cooling_off_active',
    'recent_warning_ignored', 'device_change_flag', 'account_age_days',
    'transaction_count'
  ];

  for (let i = 0; i < count; i++) {
    // Generate normal transaction features
    const features = [
      Math.random() * 2 + 0.5,           // amount_ratio: 0.5-2.5 (normal range)
      (Math.random() - 0.5) * 2,         // amount_zscore: -1 to 1
      Math.random() < 0.3 ? 1 : 0,        // is_new_payee: 30% new
      Math.random() * 0.5 + 0.5,          // payee_trust_score: 0.5-1.0
      Math.floor(Math.random() * 20),     // payee_payment_count: 0-20
      Math.random() * 2 + 0.5,            // txn_frequency_recent: 0.5-2.5
      Math.random() < 0.1 ? 1 : 0,       // velocity_spike: 10% spike
      Math.random() * 0.3,                // time_deviation_score: 0-0.3
      Math.random() < 0.2 ? 1 : 0,        // is_unusual_hour: 20%
      Math.random() * 1.5 + 0.5,          // confirmation_time_ratio: 0.5-2.0
      Math.random() * 0.3,                // hesitation_score: 0-0.3
      Math.random() * 2 + 0.5,            // amount_edit_count_ratio: 0.5-2.5
      Math.random() * 0.3 + 0.3,          // intent_risk_score: 0.3-0.6
      Math.random() < 0.1 ? 1 : 0,        // intent_direction_mismatch: 10%
      Math.floor(Math.random() * 3),      // user_maturity_flag: 0-2
      Math.random() < 0.05 ? 1 : 0,       // cooling_off_active: 5%
      Math.random() < 0.1 ? 1 : 0,        // recent_warning_ignored: 10%
      0,                                  // device_change_flag: 0 (stubbed)
      Math.floor(Math.random() * 365),   // account_age_days: 0-365
      Math.floor(Math.random() * 100)     // transaction_count: 0-100
    ];

    data.push(features);
  }

  return { data, featureNames };
}

/**
 * Load training data from Phase 1 transactions (if available)
 */
async function loadPhase1Transactions() {
  try {
    const Transaction = require('../models/Transaction');
    const transactions = await Transaction.find({
      risk_level: 'LOW' // Only use low-risk transactions as "normal"
    }).limit(500);

    if (transactions.length === 0) {
      return null;
    }

    // Convert transactions to feature vectors
    // Note: This is simplified - in production, you'd use the actual feature extractor
    const featureVectors = transactions.map(txn => {
      // Simplified feature extraction for training data
      // In production, use extractFeaturesV1
      return [
        Math.random() * 2 + 0.5,  // Placeholder - would use real features
        // ... other features
      ];
    });

    return featureVectors;
  } catch (error) {
    console.warn('Could not load Phase 1 transactions:', error.message);
    return null;
  }
}

/**
 * Train the Isolation Forest model
 */
async function trainModel() {
  console.log('🔄 Training Isolation Forest model...');

  // Generate synthetic data for training
  const synthetic = generateSyntheticTrainingData(1000);
  console.log(`✅ Generated ${synthetic.data.length} synthetic training samples`);

  // Try to load Phase 1 data
  const phase1Data = await loadPhase1Transactions();
  if (phase1Data && phase1Data.length > 0) {
    console.log(`✅ Loaded ${phase1Data.length} Phase 1 transactions`);
    synthetic.data = synthetic.data.concat(phase1Data);
  }

  // Train model
  const model = new IsolationForest(100, 256, 0.1);
  model.fit(synthetic.data);
  console.log('✅ Model training completed');

  // Build calibration from normal samples
  console.log('\n📊 Building percentile-based calibration...');
  
  // Generate ≥2000 normal samples for calibration
  const calibrationData = generateSyntheticTrainingData(2500);
  console.log(`✅ Generated ${calibrationData.data.length} normal samples for calibration`);
  
  // Normalize calibration samples using model's feature ranges
  const normalizedCalibration = calibrationData.data.map(sample => {
    return model._normalize([sample])[0];
  });
  
  // Build calibration percentiles
  model.buildCalibration(normalizedCalibration);
  console.log('✅ Calibration completed');

  // Save model (includes calibration percentiles)
  const modelPath = path.join(__dirname, '../models/ml_model.json');
  await fs.writeFile(modelPath, JSON.stringify(model.toJSON(), null, 2));
  console.log(`✅ Model saved to ${modelPath}`);

  return { model, featureNames: synthetic.featureNames };
}

/**
 * Load trained model from disk
 */
async function loadModel() {
  try {
    const modelPath = path.join(__dirname, '../models/ml_model.json');
    const modelData = await fs.readFile(modelPath, 'utf8');
    const json = JSON.parse(modelData);
    const model = IsolationForest.fromJSON(json);
    
    // Get feature names
    const featureNames = [
      'amount_ratio', 'amount_zscore', 'is_new_payee', 'payee_trust_score',
      'payee_payment_count', 'txn_frequency_recent', 'velocity_spike',
      'time_deviation_score', 'is_unusual_hour', 'confirmation_time_ratio',
      'hesitation_score', 'amount_edit_count_ratio', 'intent_risk_score',
      'intent_direction_mismatch', 'user_maturity_flag', 'cooling_off_active',
      'recent_warning_ignored', 'device_change_flag', 'account_age_days',
      'transaction_count'
    ];

    return { model, featureNames };
  } catch (error) {
    console.warn('Model not found, training new model...', error.message);
    return await trainModel();
  }
}

module.exports = {
  trainModel,
  loadModel,
  generateSyntheticTrainingData
};
