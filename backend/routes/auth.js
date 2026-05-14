const express = require('express');

const router = express.Router();

const otpStore = new Map();
const OTP_EXPIRY_MS = 10 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;

const cleanupExpiredOtps = () => {
  const now = Date.now();
  for (const [email, entry] of otpStore.entries()) {
    if (entry.expiresAt < now) {
      otpStore.delete(email);
    }
  }
};

const normalizeEmail = (email = '') => email.trim().toLowerCase();

router.post('/send-reset-otp', (req, res) => {
  cleanupExpiredOtps();

  const { email, recoveryEmail } = req.body || {};
  const normalizedEmail = normalizeEmail(email);
  const normalizedRecoveryEmail = normalizeEmail(recoveryEmail);

  if (!normalizedEmail || !normalizedRecoveryEmail) {
    return res.status(400).json({ message: 'Email and recoveryEmail are required.' });
  }

  if (normalizedEmail !== normalizedRecoveryEmail) {
    return res.status(400).json({ message: 'Recovery email does not match the configured admin email.' });
  }

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  otpStore.set(normalizedEmail, {
    otp,
    expiresAt: Date.now() + OTP_EXPIRY_MS,
    attempts: 0,
  });

  return res.json({
    message: 'Reset code generated locally.',
    otp,
  });
});

router.post('/verify-reset-otp', (req, res) => {
  cleanupExpiredOtps();

  const { email, otp } = req.body || {};
  const normalizedEmail = normalizeEmail(email);
  const normalizedOtp = String(otp || '').trim();

  if (!normalizedEmail || !normalizedOtp) {
    return res.status(400).json({ message: 'Email and OTP are required.' });
  }

  const entry = otpStore.get(normalizedEmail);

  if (!entry) {
    return res.status(400).json({ message: 'Reset code not found or expired. Please request a new one.' });
  }

  if (entry.attempts >= OTP_MAX_ATTEMPTS) {
    otpStore.delete(normalizedEmail);
    return res.status(400).json({ message: 'Too many invalid attempts. Please request a new code.' });
  }

  if (entry.otp !== normalizedOtp) {
    entry.attempts += 1;
    otpStore.set(normalizedEmail, entry);
    return res.status(400).json({ message: 'Invalid reset code.' });
  }

  otpStore.delete(normalizedEmail);
  return res.json({ message: 'Reset code verified.' });
});

module.exports = router;
