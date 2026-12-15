export const RESOURCE_CATEGORIES = [
  'Lecture Notes',
  'Lab Manual',
  'Past Papers',
  'Project Guide',
  'Cheatsheet',
  'Video / Tutorial',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parsePositiveId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

export function validateRegisterInput(body = {}) {
  const errors = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const department =
    typeof body.department === 'string' && body.department.trim()
      ? body.department.trim()
      : 'Computer Science';

  if (name.length < 2 || name.length > 100) {
    errors.push('Name must be between 2 and 100 characters.');
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.push('Please provide a valid email address.');
  }
  if (password.length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }
  if (department.length > 100) {
    errors.push('Department must be 100 characters or fewer.');
  }

  return { errors, data: { name, email, password, department } };
}

export function validateLoginInput(body = {}) {
  const errors = [];
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!EMAIL_REGEX.test(email)) {
    errors.push('Please provide a valid email address.');
  }
  if (!password) {
    errors.push('Password is required.');
  }

  return { errors, data: { email, password } };
}

export function validateResourceInput(body = {}) {
  const errors = [];
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const courseCode = typeof body.course_code === 'string' ? body.course_code.trim().toUpperCase() : '';
  const semester = typeof body.semester === 'string' && body.semester.trim() ? body.semester.trim() : 'All';
  const resourceUrl = typeof body.resource_url === 'string' ? body.resource_url.trim() : '';

  if (title.length < 3 || title.length > 180) {
    errors.push('Title must be between 3 and 180 characters.');
  }
  if (description.length < 10 || description.length > 2000) {
    errors.push('Description must be between 10 and 2000 characters.');
  }
  if (!RESOURCE_CATEGORIES.includes(category)) {
    errors.push(`Category must be one of: ${RESOURCE_CATEGORIES.join(', ')}.`);
  }
  if (courseCode.length < 2 || courseCode.length > 30) {
    errors.push('Course code must be between 2 and 30 characters.');
  }
  if (semester.length > 20) {
    errors.push('Semester must be 20 characters or fewer.');
  }

  try {
    const parsed = new URL(resourceUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      errors.push('Resource URL must start with http:// or https://.');
    }
  } catch {
    errors.push('Please provide a valid Resource URL (including http:// or https://).');
  }

  return {
    errors,
    data: {
      title,
      description,
      category,
      course_code: courseCode,
      semester,
      resource_url: resourceUrl,
    },
  };
}

export function validateCommentInput(body = {}) {
  const commentBody = typeof body.body === 'string' ? body.body.trim() : '';
  const errors = [];
  if (commentBody.length < 2 || commentBody.length > 800) {
    errors.push('Comment must be between 2 and 800 characters.');
  }
  return { errors, data: { body: commentBody } };
}
