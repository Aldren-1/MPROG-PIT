const STUDENT_ID_PATTERN = /^\d{10}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_TOPIC_LENGTH = 5;
const MIN_PASSWORD_LENGTH = 6;

export function validateStudentId(studentId: string): string | null {
  if (STUDENT_ID_PATTERN.test(studentId)) return null;
  return 'Student ID must be exactly 10 digits.';
}

export function validateTopic(topic: string): string | null {
  if (topic.trim().length >= MIN_TOPIC_LENGTH) return null;
  return `Topic must be at least ${MIN_TOPIC_LENGTH} characters.`;
}

export function validateEmail(email: string): string | null {
  if (EMAIL_PATTERN.test(email.trim())) return null;
  return 'Enter a valid email address.';
}

export function validatePassword(password: string): string | null {
  if (password.length >= MIN_PASSWORD_LENGTH) return null;
  return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
}

export function validatePasswordMatch(password: string, confirmation: string): string | null {
  if (password === confirmation) return null;
  return 'Passwords do not match.';
}