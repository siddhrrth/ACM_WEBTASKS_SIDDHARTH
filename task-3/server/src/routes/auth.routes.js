import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { HttpError, requireAuth, signToken } from '../middleware/auth.js';
import { validateLoginInput, validateRegisterInput } from '../utils/validators.js';

export function createAuthRouter(queryFn) {
  const router = Router();

  router.post('/register', async (req, res, next) => {
    try {
      const { errors, data } = validateRegisterInput(req.body);
      if (errors.length > 0) {
        return next(new HttpError(400, errors[0], errors));
      }

      const existing = await queryFn('SELECT id FROM users WHERE email = $1', [data.email]);
      if (existing.rows.length > 0) {
        return next(new HttpError(409, 'An account with this email already exists.'));
      }

      const passwordHash = await bcrypt.hash(data.password, 10);
      const result = await queryFn(
        `INSERT INTO users (name, email, password_hash, department)
         VALUES ($1, $2, $3, $4)
         RETURNING id, name, email, department, role, created_at`,
        [data.name, data.email, passwordHash, data.department]
      );

      const user = result.rows[0];
      const token = signToken(user);
      return res.status(201).json({ user, token });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/login', async (req, res, next) => {
    try {
      const { errors, data } = validateLoginInput(req.body);
      if (errors.length > 0) {
        return next(new HttpError(400, errors[0], errors));
      }

      const result = await queryFn(
        `SELECT id, name, email, password_hash, department, role, created_at
         FROM users
         WHERE email = $1`,
        [data.email]
      );

      const userRow = result.rows[0];
      if (!userRow) {
        return next(new HttpError(401, 'Invalid email or password.'));
      }

      const isMatch = await bcrypt.compare(data.password, userRow.password_hash);
      if (!isMatch) {
        return next(new HttpError(401, 'Invalid email or password.'));
      }

      const user = {
        id: userRow.id,
        name: userRow.name,
        email: userRow.email,
        department: userRow.department,
        role: userRow.role,
        created_at: userRow.created_at,
      };
      const token = signToken(user);
      return res.status(200).json({ user, token });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/me', requireAuth, async (req, res, next) => {
    try {
      const result = await queryFn(
        `SELECT id, name, email, department, role, created_at
         FROM users
         WHERE id = $1`,
        [req.user.id]
      );

      if (result.rows.length === 0) {
        return next(new HttpError(404, 'User account not found.'));
      }

      return res.status(200).json({ user: result.rows[0] });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
