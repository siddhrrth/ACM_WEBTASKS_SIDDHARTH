-- Seed data for Student Resource Hub (idempotent)
-- Demo user password for both accounts: Student@123
INSERT INTO users (name, email, password_hash, department, role)
VALUES
  (
    'Aarav Nair',
    'aarav@campus.edu',
    '$2a$10$5YBugk7ENJUR02Z0yqfzJuISziAWlb8K.uHxEy3wtU./Af1EhZmru',
    'Computer Science',
    'student'
  ),
  (
    'Meera Krishnan',
    'meera@campus.edu',
    '$2a$10$5YBugk7ENJUR02Z0yqfzJuISziAWlb8K.uHxEy3wtU./Af1EhZmru',
    'Electronics & Communication',
    'admin'
  )
ON CONFLICT (email) DO NOTHING;

INSERT INTO resources (title, description, category, course_code, semester, resource_url, user_id)
SELECT
  'Data Structures & Algorithms Complete Notes',
  'Concise handwritten-style summary covering trees, graphs, dynamic programming, and amortized analysis with worked examples.',
  'Lecture Notes',
  'CS201',
  'Sem 3',
  'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
  u.id
FROM users u
WHERE u.email = 'aarav@campus.edu'
  AND NOT EXISTS (SELECT 1 FROM resources WHERE title = 'Data Structures & Algorithms Complete Notes');

INSERT INTO resources (title, description, category, course_code, semester, resource_url, user_id)
SELECT
  'PostgreSQL & Relational Algebra Cheatsheet',
  'Quick reference for joins, window functions, indexing strategies, and normal forms (1NF through BCNF).',
  'Cheatsheet',
  'CS304',
  'Sem 5',
  'https://www.postgresql.org/docs/current/tutorial.html',
  u.id
FROM users u
WHERE u.email = 'meera@campus.edu'
  AND NOT EXISTS (SELECT 1 FROM resources WHERE title = 'PostgreSQL & Relational Algebra Cheatsheet');

INSERT INTO resources (title, description, category, course_code, semester, resource_url, user_id)
SELECT
  'Operating Systems Lab: Process Scheduling & Semaphores',
  'Step-by-step C implementations for FCFS, SJF, Round Robin, and Producer-Consumer synchronization labs.',
  'Lab Manual',
  'CS302',
  'Sem 5',
  'https://pages.cs.wisc.edu/~remzi/OSTEP/',
  u.id
FROM users u
WHERE u.email = 'aarav@campus.edu'
  AND NOT EXISTS (SELECT 1 FROM resources WHERE title = 'Operating Systems Lab: Process Scheduling & Semaphores');
