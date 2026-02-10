const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Helper to generate a short OTP (demo only)
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

/**
 * POST /user/nominee
 * Body: { user_id, name, phone, relationship }
 * - Stores nominee details (no OTP verification required)
 */
router.post('/', async (req, res) => {
  try {
    const { user_id, name, phone, relationship } = req.body;
    if (!user_id) return res.status(400).json({ error: 'Missing user_id' });
    if (!name || !phone) return res.status(400).json({ error: 'Name and phone are required' });

    let user = await User.findOne({ user_id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Set nominee details
    user.nominee = user.nominee || {};
    user.nominee.name = name;
    user.nominee.phone = phone;
    user.nominee.relationship = relationship || '';
    user.nominee.enabled = true;
    user.nominee.verified = true; // Auto-verified (no OTP required)

    await user.save();

    console.log(`✅ Nominee registered for ${user_id}: ${name} (${phone})`);

    res.json({
      status: 'OK',
      nominee: {
        name: user.nominee.name,
        phone: user.nominee.phone,
        relationship: user.nominee.relationship,
        enabled: user.nominee.enabled,
        verified: user.nominee.verified
      }
    });
  } catch (error) {
    console.error('Error in /user/nominee:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /user/nominee
 * Body: { user_id }
 * - Removes nominee details
 */
router.delete('/', async (req, res) => {
  try {
    const { user_id } = req.body;
    if (!user_id) return res.status(400).json({ error: 'Missing user_id' });

    const user = await User.findOne({ user_id });
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.nominee = undefined;
    await user.save();

    console.log(`✅ Nominee removed for ${user_id}`);

    res.json({ status: 'OK', message: 'Nominee removed' });
  } catch (error) {
    console.error('Error in DELETE /user/nominee:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /user/nominee/verify
 * Body: { user_id, code }
 */
router.post('/verify', async (req, res) => {
  try {
    const { user_id, code } = req.body;
    if (!user_id || !code) return res.status(400).json({ error: 'Missing user_id or code' });
    const user = await User.findOne({ user_id });
    if (!user || !user.nominee) return res.status(404).json({ error: 'Nominee not found' });

    if (!user.nominee.otp_code || !user.nominee.otp_expiry) {
      return res.status(400).json({ error: 'No OTP was issued' });
    }

    if (new Date() > new Date(user.nominee.otp_expiry)) {
      return res.status(400).json({ error: 'OTP expired' });
    }

    if (user.nominee.otp_code !== code) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    user.nominee.verified = true;
    user.nominee.otp_code = undefined;
    user.nominee.otp_expiry = undefined;
    await user.save();

    res.json({ status: 'VERIFIED' });
  } catch (error) {
    console.error('Error in /user/nominee/verify:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /user/nominee?user_id=...
 */
router.get('/', async (req, res) => {
  try {
    const { user_id } = req.query;
    if (!user_id) return res.status(400).json({ error: 'Missing user_id' });
    const user = await User.findOne({ user_id });
    if (!user || !user.nominee) return res.status(404).json({ error: 'Nominee not found' });
    res.json({ nominee: { name: user.nominee.name, phone: user.nominee.phone, relationship: user.nominee.relationship, enabled: user.nominee.enabled, verified: user.nominee.verified, last_alert_at: user.nominee.last_nominee_alert_at } });
  } catch (error) {
    console.error('Error in GET /user/nominee:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
