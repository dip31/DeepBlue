/**
 * ML Inference API Routes
 * 
 * Contract: docs/ML_CONTRACT_v1.md
 * Endpoint: POST /ml/infer
 */

const express = require('express');
const router = express.Router();
const { infer, validateFeatureVector } = require('../ml/inferenceService');

/**
 * POST /ml/infer
 * ML inference endpoint (frozen contract v1)
 */
router.post('/infer', async (req, res) => {
  try {
    const { feature_version, features } = req.body;

    // Validate feature version
    if (feature_version !== 'v1') {
      return res.status(400).json({
        error: 'Invalid feature_version',
        message: `Expected 'v1', got '${feature_version}'`
      });
    }

    // Validate feature vector
    if (!features || typeof features !== 'object') {
      return res.status(400).json({
        error: 'Missing or invalid features',
        message: 'Features must be an object'
      });
    }

    try {
      validateFeatureVector(features);
    } catch (validationError) {
      return res.status(400).json({
        error: 'Feature validation failed',
        message: validationError.message
      });
    }

    // Run inference (with timeout)
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Inference timeout')), 500);
    });

    const inferencePromise = infer(features);

    const result = await Promise.race([inferencePromise, timeoutPromise]);

    // Return result
    res.status(200).json(result);

  } catch (error) {
    console.error('ML inference error:', error);
    
    if (error.message === 'Inference timeout') {
      return res.status(504).json({
        error: 'Inference timeout',
        message: 'ML inference exceeded 500ms timeout'
      });
    }

    res.status(500).json({
      error: 'Inference failed',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

/**
 * GET /ml/health
 * ML service health check
 */
router.get('/health', async (req, res) => {
  try {
    const { initializeModel } = require('../ml/inferenceService');
    await initializeModel();
    
    res.status(200).json({
      status: 'OK',
      model_loaded: true,
      feature_version: 'v1',
      model_version: 'v1.0.0'
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      model_loaded: false,
      error: error.message
    });
  }
});

module.exports = router;
