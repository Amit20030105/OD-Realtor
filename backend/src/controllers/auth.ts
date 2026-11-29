import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import config from '../config/env';

// In-memory rate limiting & brute-force security lockout
interface AttemptRecord {
  attempts: number;
  lockUntil: number;
}
const loginAttempts = new Map<string, AttemptRecord>();

function pruneStaleAttempts(now: number) {
  if (loginAttempts.size < 2000) return;
  for (const [key, rec] of loginAttempts.entries()) {
    if (rec.lockUntil > 0 && rec.lockUntil <= now) {
      loginAttempts.delete(key);
    }
  }
}

export const login = async (req: Request, res: Response) => {
  try {
    const email = typeof req.body?.email === 'string' ? req.body.email : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const clientIp = req.ip || 'client';
    const cleanEmail = email.toLowerCase().trim();
    const cleanPass = password.trim();

    if (!cleanEmail || !cleanPass || cleanEmail.length > 254 || cleanPass.length > 128) {
      return res.status(400).json({ success: false, error: 'Valid User ID and password are required' });
    }

    const now = Date.now();
    pruneStaleAttempts(now);

    const lockKey = `${clientIp}_${cleanEmail}`;
    const record = loginAttempts.get(lockKey);

    if (record && record.lockUntil > now) {
      const waitMinutes = Math.ceil((record.lockUntil - now) / 60000);
      return res.status(429).json({
        success: false,
        error: `Security Lockout: Too many failed attempts. Try again in ${waitMinutes} minute(s).`
      });
    }

    // Check configured admin account (hashed comparison - no plaintext secret in source)
    if (cleanEmail === config.admin.email) {
      const isValidAdminPass = await bcrypt.compare(cleanPass, config.admin.passwordHash);
      if (isValidAdminPass) {
        loginAttempts.delete(lockKey);
        const token = jwt.sign(
          { id: 'admin-master', email: config.admin.email, role: 'admin' },
          config.jwtSecret,
          { expiresIn: '7d' }
        );
        return res.json({
          success: true,
          token,
          user: { email: config.admin.email, role: 'admin' },
          message: 'Admin authenticated successfully'
        });
      }
    }

    // Also check MongoDB User collection
    const user = await User.findOne({ email: cleanEmail });
    if (user && user.role === 'admin') {
      const isMatch = await bcrypt.compare(cleanPass, user.password);
      if (isMatch) {
        loginAttempts.delete(lockKey);
        const token = jwt.sign(
          { id: String(user._id), email: user.email, role: user.role },
          config.jwtSecret,
          { expiresIn: '7d' }
        );
        return res.json({
          success: true,
          token,
          user: { email: user.email, role: user.role }
        });
      }
    }

    // Invalid credentials: track failed attempt
    const prevAttempts = record && record.lockUntil > 0 && record.lockUntil <= now ? 0 : (record?.attempts || 0);
    const currentAttempts = prevAttempts + 1;
    let lockUntil = 0;
    if (currentAttempts >= 5) {
      lockUntil = now + 15 * 60 * 1000; // 15 min lockout
    }
    loginAttempts.set(lockKey, { attempts: currentAttempts, lockUntil });

    return res.status(401).json({
      success: false,
      error:
        lockUntil > 0
          ? 'Too many failed login attempts. Account temporarily locked for 15 minutes.'
          : `Invalid User ID or Password. Attempts remaining: ${Math.max(0, 5 - currentAttempts)}`
    });
  } catch {
    res.status(500).json({ success: false, error: 'Authentication service error' });
  }
};

export const verifyAuth = async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'No token provided' });
    }
    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, config.jwtSecret);
    if (!decoded || typeof decoded !== 'object' || (decoded as { role?: string }).role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Admin privileges required' });
    }
    return res.json({ success: true, user: decoded });
  } catch {
    return res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
};
