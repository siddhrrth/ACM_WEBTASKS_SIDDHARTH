import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import {
  parsePositiveId,
  validateRegisterInput,
  validateResourceInput,
} from '../src/utils/validators.js';

process.env.JWT_SECRET = 'test_secret_for_unit_tests_only';

function createMockDb() {
  let nextUserId = 1;
  let nextResourceId = 1;
  const users = [];
  const resources = [];
  const comments = [];

  async function queryFn(sql, params = []) {
    const normalized = sql.replace(/\s+/g, ' ').trim();

    if (normalized === 'SELECT 1') {
      return { rows: [{ '?column?': 1 }] };
    }

    if (normalized.startsWith('SELECT id FROM users WHERE email = $1')) {
      const found = users.filter((u) => u.email === params[0]);
      return { rows: found.map((u) => ({ id: u.id })) };
    }

    if (normalized.startsWith('INSERT INTO users')) {
      const user = {
        id: nextUserId++,
        name: params[0],
        email: params[1],
        password_hash: params[2],
        department: params[3],
        role: 'student',
        created_at: new Date().toISOString(),
      };
      users.push(user);
      const { password_hash: _ph, ...safeUser } = user;
      return { rows: [safeUser] };
    }

    if (normalized.includes('FROM users WHERE email = $1')) {
      const found = users.filter((u) => u.email === params[0]);
      return { rows: found };
    }

    if (normalized.startsWith('INSERT INTO resources')) {
      const resource = {
        id: nextResourceId++,
        title: params[0],
        description: params[1],
        category: params[2],
        course_code: params[3],
        semester: params[4],
        resource_url: params[5],
        user_id: params[6],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      resources.push(resource);
      return { rows: [{ id: resource.id }] };
    }

    if (normalized.includes('FROM resources r JOIN users u ON u.id = r.user_id') && normalized.includes('GROUP BY')) {
      const idParam = normalized.includes('WHERE r.id = $1') ? params[0] : null;
      const filtered = idParam ? resources.filter((r) => r.id === idParam) : resources;
      return {
        rows: filtered.map((r) => {
          const author = users.find((u) => u.id === r.user_id);
          return {
            ...r,
            author_name: author?.name || 'Unknown',
            author_department: author?.department || 'CS',
            comment_count: comments.filter((c) => c.resource_id === r.id).length,
          };
        }),
      };
    }

    if (normalized.includes('FROM resources r JOIN users u ON u.id = r.user_id WHERE r.id = $1')) {
      const r = resources.find((item) => item.id === params[0]);
      if (!r) return { rows: [] };
      const author = users.find((u) => u.id === r.user_id);
      return {
        rows: [
          {
            ...r,
            author_name: author?.name || 'Unknown',
            author_department: author?.department || 'CS',
          },
        ],
      };
    }

    if (normalized.includes('FROM resource_comments c')) {
      return { rows: [] };
    }

    if (normalized.startsWith('SELECT id, user_id FROM resources WHERE id = $1')) {
      const r = resources.find((item) => item.id === params[0]);
      return { rows: r ? [{ id: r.id, user_id: r.user_id }] : [] };
    }

    if (normalized.startsWith('UPDATE resources SET')) {
      const r = resources.find((item) => item.id === params[6]);
      if (r) {
        r.title = params[0];
        r.description = params[1];
        r.category = params[2];
        r.course_code = params[3];
        r.semester = params[4];
        r.resource_url = params[5];
        r.updated_at = new Date().toISOString();
      }
      return { rows: [] };
    }

    if (normalized.startsWith('DELETE FROM resources WHERE id = $1')) {
      const idx = resources.findIndex((item) => item.id === params[0]);
      if (idx !== -1) resources.splice(idx, 1);
      return { rows: [] };
    }

    throw new Error(`Unhandled mock SQL: ${normalized}`);
  }

  return queryFn;
}

test('validators enforce input rules', () => {
  assert.equal(parsePositiveId('12'), 12);
  assert.equal(parsePositiveId('-3'), null);
  assert.equal(parsePositiveId('abc'), null);

  const badReg = validateRegisterInput({ name: 'A', email: 'bad', password: '123' });
  assert.equal(badReg.errors.length, 3);

  const goodRes = validateResourceInput({
    title: 'DBMS Notes',
    description: 'Detailed ER diagrams and SQL normalization guide.',
    category: 'Lecture Notes',
    course_code: 'cs304',
    semester: 'Sem 5',
    resource_url: 'https://example.com/dbms',
  });
  assert.equal(goodRes.errors.length, 0);
  assert.equal(goodRes.data.course_code, 'CS304');
});

test('Auth and Resource CRUD endpoints return proper HTTP status codes', async () => {
  const app = createApp({ queryFn: createMockDb() });
  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Register user 1
    const reg1 = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Alice Student',
        email: 'alice@campus.edu',
        password: 'password123',
        department: 'CSE',
      }),
    });
    assert.equal(reg1.status, 201);
    const { token: token1 } = await reg1.json();
    assert.ok(token1);

    // 2. Register user 2
    const reg2 = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bob Student',
        email: 'bob@campus.edu',
        password: 'password123',
        department: 'ECE',
      }),
    });
    assert.equal(reg2.status, 201);
    const { token: token2 } = await reg2.json();

    // 3. Unauthenticated POST -> 401
    const unauthCreate = await fetch(`${baseUrl}/api/resources`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(unauthCreate.status, 401);

    // 4. Invalid payload -> 400
    const badCreate = await fetch(`${baseUrl}/api/resources`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token1}`,
      },
      body: JSON.stringify({ title: 'Hi' }),
    });
    assert.equal(badCreate.status, 400);

    // 5. Valid POST -> 201
    const createRes = await fetch(`${baseUrl}/api/resources`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token1}`,
      },
      body: JSON.stringify({
        title: 'Linear Algebra Cheatsheet',
        description: 'Eigenvalues, SVD, and vector spaces summarized clearly.',
        category: 'Cheatsheet',
        course_code: 'MAT201',
        semester: 'Sem 3',
        resource_url: 'https://example.com/linalg',
      }),
    });
    assert.equal(createRes.status, 201);
    const { resource } = await createRes.json();
    assert.equal(resource.id, 1);

    // 6. GET all -> 200
    const listRes = await fetch(`${baseUrl}/api/resources`);
    assert.equal(listRes.status, 200);
    const listJson = await listRes.json();
    assert.equal(listJson.resources.length, 1);

    // 7. GET missing -> 404
    const missingRes = await fetch(`${baseUrl}/api/resources/999`);
    assert.equal(missingRes.status, 404);

    // 8. PUT by non-owner -> 403
    const forbiddenPut = await fetch(`${baseUrl}/api/resources/1`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token2}`,
      },
      body: JSON.stringify({
        title: 'Hacked Title',
        description: 'Attempting unauthorized edit.',
        category: 'Cheatsheet',
        course_code: 'MAT201',
        semester: 'Sem 3',
        resource_url: 'https://example.com/linalg',
      }),
    });
    assert.equal(forbiddenPut.status, 403);

    // 9. PUT by owner -> 200
    const ownerPut = await fetch(`${baseUrl}/api/resources/1`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token1}`,
      },
      body: JSON.stringify({
        title: 'Linear Algebra Master Cheatsheet',
        description: 'Updated with worked matrix decomposition examples.',
        category: 'Cheatsheet',
        course_code: 'MAT201',
        semester: 'Sem 3',
        resource_url: 'https://example.com/linalg-v2',
      }),
    });
    assert.equal(ownerPut.status, 200);
    const updatedJson = await ownerPut.json();
    assert.equal(updatedJson.resource.title, 'Linear Algebra Master Cheatsheet');

    // 10. DELETE by non-owner -> 403
    const forbiddenDel = await fetch(`${baseUrl}/api/resources/1`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token2}` },
    });
    assert.equal(forbiddenDel.status, 403);

    // 11. DELETE by owner -> 200
    const ownerDel = await fetch(`${baseUrl}/api/resources/1`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token1}` },
    });
    assert.equal(ownerDel.status, 200);
  } finally {
    server.close();
  }
});
