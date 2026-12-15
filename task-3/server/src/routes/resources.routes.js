import { Router } from 'express';
import { HttpError, requireAuth } from '../middleware/auth.js';
import {
  parsePositiveId,
  validateCommentInput,
  validateResourceInput,
} from '../utils/validators.js';

export function createResourcesRouter(queryFn) {
  const router = Router();

  // GET /api/resources - List with search, category, semester, and sorting
  router.get('/', async (req, res, next) => {
    try {
      const { q, category, semester, course_code: courseCode, sort } = req.query;
      const conditions = [];
      const params = [];

      if (typeof q === 'string' && q.trim()) {
        params.push(`%${q.trim()}%`);
        const idx = params.length;
        conditions.push(
          `(r.title ILIKE $${idx} OR r.description ILIKE $${idx} OR r.course_code ILIKE $${idx})`
        );
      }

      if (typeof category === 'string' && category.trim() && category !== 'All') {
        params.push(category.trim());
        conditions.push(`r.category = $${params.length}`);
      }

      if (typeof semester === 'string' && semester.trim() && semester !== 'All') {
        params.push(semester.trim());
        conditions.push(`r.semester = $${params.length}`);
      }

      if (typeof courseCode === 'string' && courseCode.trim()) {
        params.push(`%${courseCode.trim()}%`);
        conditions.push(`r.course_code ILIKE $${params.length}`);
      }

      const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const orderBy = sort === 'oldest' ? 'r.created_at ASC' : 'r.created_at DESC';

      const sql = `
        SELECT
          r.id,
          r.title,
          r.description,
          r.category,
          r.course_code,
          r.semester,
          r.resource_url,
          r.user_id,
          r.created_at,
          r.updated_at,
          u.name AS author_name,
          u.department AS author_department,
          COUNT(c.id)::int AS comment_count
        FROM resources r
        JOIN users u ON u.id = r.user_id
        LEFT JOIN resource_comments c ON c.resource_id = r.id
        ${whereClause}
        GROUP BY r.id, u.name, u.department
        ORDER BY ${orderBy}
      `;

      const result = await queryFn(sql, params);
      return res.status(200).json({ resources: result.rows });
    } catch (err) {
      return next(err);
    }
  });

  // GET /api/resources/:id - Single resource with comments
  router.get('/:id', async (req, res, next) => {
    try {
      const resourceId = parsePositiveId(req.params.id);
      if (!resourceId) {
        return next(new HttpError(400, 'Invalid resource ID.'));
      }

      const resourceResult = await queryFn(
        `SELECT
           r.id,
           r.title,
           r.description,
           r.category,
           r.course_code,
           r.semester,
           r.resource_url,
           r.user_id,
           r.created_at,
           r.updated_at,
           u.name AS author_name,
           u.department AS author_department
         FROM resources r
         JOIN users u ON u.id = r.user_id
         WHERE r.id = $1`,
        [resourceId]
      );

      if (resourceResult.rows.length === 0) {
        return next(new HttpError(404, 'Resource not found.'));
      }

      const commentsResult = await queryFn(
        `SELECT
           c.id,
           c.resource_id,
           c.user_id,
           c.body,
           c.created_at,
           u.name AS author_name,
           u.department AS author_department
         FROM resource_comments c
         JOIN users u ON u.id = c.user_id
         WHERE c.resource_id = $1
         ORDER BY c.created_at ASC`,
        [resourceId]
      );

      return res.status(200).json({
        resource: resourceResult.rows[0],
        comments: commentsResult.rows,
      });
    } catch (err) {
      return next(err);
    }
  });

  // POST /api/resources - Create resource
  router.post('/', requireAuth, async (req, res, next) => {
    try {
      const { errors, data } = validateResourceInput(req.body);
      if (errors.length > 0) {
        return next(new HttpError(400, errors[0], errors));
      }

      const inserted = await queryFn(
        `INSERT INTO resources (title, description, category, course_code, semester, resource_url, user_id)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id`,
        [
          data.title,
          data.description,
          data.category,
          data.course_code,
          data.semester,
          data.resource_url,
          req.user.id,
        ]
      );

      const fullRecord = await queryFn(
        `SELECT
           r.*,
           u.name AS author_name,
           u.department AS author_department,
           0::int AS comment_count
         FROM resources r
         JOIN users u ON u.id = r.user_id
         WHERE r.id = $1`,
        [inserted.rows[0].id]
      );

      return res.status(201).json({ resource: fullRecord.rows[0] });
    } catch (err) {
      return next(err);
    }
  });

  // PUT /api/resources/:id - Update resource (owner or admin)
  router.put('/:id', requireAuth, async (req, res, next) => {
    try {
      const resourceId = parsePositiveId(req.params.id);
      if (!resourceId) {
        return next(new HttpError(400, 'Invalid resource ID.'));
      }

      const { errors, data } = validateResourceInput(req.body);
      if (errors.length > 0) {
        return next(new HttpError(400, errors[0], errors));
      }

      const existing = await queryFn('SELECT id, user_id FROM resources WHERE id = $1', [
        resourceId,
      ]);
      if (existing.rows.length === 0) {
        return next(new HttpError(404, 'Resource not found.'));
      }

      const ownerId = existing.rows[0].user_id;
      if (ownerId !== req.user.id && req.user.role !== 'admin') {
        return next(new HttpError(403, 'You are not allowed to edit this resource.'));
      }

      await queryFn(
        `UPDATE resources
         SET title = $1,
             description = $2,
             category = $3,
             course_code = $4,
             semester = $5,
             resource_url = $6,
             updated_at = NOW()
         WHERE id = $7`,
        [
          data.title,
          data.description,
          data.category,
          data.course_code,
          data.semester,
          data.resource_url,
          resourceId,
        ]
      );

      const updated = await queryFn(
        `SELECT
           r.*,
           u.name AS author_name,
           u.department AS author_department,
           COUNT(c.id)::int AS comment_count
         FROM resources r
         JOIN users u ON u.id = r.user_id
         LEFT JOIN resource_comments c ON c.resource_id = r.id
         WHERE r.id = $1
         GROUP BY r.id, u.name, u.department`,
        [resourceId]
      );

      return res.status(200).json({ resource: updated.rows[0] });
    } catch (err) {
      return next(err);
    }
  });

  // DELETE /api/resources/:id - Delete resource (owner or admin)
  router.delete('/:id', requireAuth, async (req, res, next) => {
    try {
      const resourceId = parsePositiveId(req.params.id);
      if (!resourceId) {
        return next(new HttpError(400, 'Invalid resource ID.'));
      }

      const existing = await queryFn('SELECT id, user_id FROM resources WHERE id = $1', [
        resourceId,
      ]);
      if (existing.rows.length === 0) {
        return next(new HttpError(404, 'Resource not found.'));
      }

      const ownerId = existing.rows[0].user_id;
      if (ownerId !== req.user.id && req.user.role !== 'admin') {
        return next(new HttpError(403, 'You are not allowed to delete this resource.'));
      }

      await queryFn('DELETE FROM resources WHERE id = $1', [resourceId]);
      return res.status(200).json({ message: 'Resource deleted successfully.', id: resourceId });
    } catch (err) {
      return next(err);
    }
  });

  // POST /api/resources/:id/comments - Add comment to a resource
  router.post('/:id/comments', requireAuth, async (req, res, next) => {
    try {
      const resourceId = parsePositiveId(req.params.id);
      if (!resourceId) {
        return next(new HttpError(400, 'Invalid resource ID.'));
      }

      const { errors, data } = validateCommentInput(req.body);
      if (errors.length > 0) {
        return next(new HttpError(400, errors[0], errors));
      }

      const existing = await queryFn('SELECT id FROM resources WHERE id = $1', [resourceId]);
      if (existing.rows.length === 0) {
        return next(new HttpError(404, 'Resource not found.'));
      }

      const inserted = await queryFn(
        `INSERT INTO resource_comments (resource_id, user_id, body)
         VALUES ($1, $2, $3)
         RETURNING id`,
        [resourceId, req.user.id, data.body]
      );

      const fullComment = await queryFn(
        `SELECT
           c.id,
           c.resource_id,
           c.user_id,
           c.body,
           c.created_at,
           u.name AS author_name,
           u.department AS author_department
         FROM resource_comments c
         JOIN users u ON u.id = c.user_id
         WHERE c.id = $1`,
        [inserted.rows[0].id]
      );

      return res.status(201).json({ comment: fullComment.rows[0] });
    } catch (err) {
      return next(err);
    }
  });

  // DELETE /api/resources/:resourceId/comments/:commentId
  router.delete('/:resourceId/comments/:commentId', requireAuth, async (req, res, next) => {
    try {
      const resourceId = parsePositiveId(req.params.resourceId);
      const commentId = parsePositiveId(req.params.commentId);
      if (!resourceId || !commentId) {
        return next(new HttpError(400, 'Invalid resource or comment ID.'));
      }

      const existing = await queryFn(
        'SELECT id, user_id FROM resource_comments WHERE id = $1 AND resource_id = $2',
        [commentId, resourceId]
      );
      if (existing.rows.length === 0) {
        return next(new HttpError(404, 'Comment not found.'));
      }

      const ownerId = existing.rows[0].user_id;
      if (ownerId !== req.user.id && req.user.role !== 'admin') {
        return next(new HttpError(403, 'You are not allowed to delete this comment.'));
      }

      await queryFn('DELETE FROM resource_comments WHERE id = $1', [commentId]);
      return res.status(200).json({ message: 'Comment deleted.', id: commentId });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
