export const NAVBAR_SCROLL_THRESHOLD = 80;

export function isNavbarSolid(
  scrollY: number,
  threshold: number = NAVBAR_SCROLL_THRESHOLD,
): boolean {
  return scrollY > threshold;
}

export interface Point {
  x: number;
  y: number;
}

export function clampPortraitPosition(
  cursorX: number,
  cursorY: number,
  viewportWidth: number,
  viewportHeight: number,
  cardWidth: number = 160,
  cardHeight: number = 212,
  offset: number = 24,
): Point {
  const margin = 16;
  let x = cursorX + offset;
  let y = cursorY - Math.round(cardHeight * 0.45);

  if (x + cardWidth + margin > viewportWidth) {
    x = Math.max(margin, cursorX - cardWidth - offset);
  }
  if (x < margin) {
    x = margin;
  }

  if (y + cardHeight + margin > viewportHeight) {
    y = Math.max(margin, viewportHeight - cardHeight - margin);
  }
  if (y < margin) {
    y = margin;
  }

  return { x, y };
}

export function getNextGameIndex(
  currentIndex: number,
  key: string,
  total: number,
): number {
  if (total <= 0) {
    return 0;
  }
  if (key === 'ArrowDown' || key === 'ArrowRight') {
    return (currentIndex + 1) % total;
  }
  if (key === 'ArrowUp' || key === 'ArrowLeft') {
    return (currentIndex - 1 + total) % total;
  }
  if (key === 'Home') {
    return 0;
  }
  if (key === 'End') {
    return total - 1;
  }
  return currentIndex;
}

export interface QuestionFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ValidationResult<T extends string> {
  valid: boolean;
  errors: Partial<Record<T, string>>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateQuestionForm(
  input: QuestionFormInput,
): ValidationResult<'name' | 'email' | 'message'> {
  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Please write at least ten characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface RoleApplicationInput {
  name: string;
  email: string;
  portfolioUrl: string;
  note: string;
}

export function validateRoleApplication(
  input: RoleApplicationInput,
): ValidationResult<'name' | 'email' | 'portfolioUrl' | 'note'> {
  const errors: Partial<
    Record<'name' | 'email' | 'portfolioUrl' | 'note', string>
  > = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const trimmedUrl = input.portfolioUrl.trim();
  if (trimmedUrl) {
    try {
      const parsed = new URL(trimmedUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.portfolioUrl = 'Link must begin with http or https.';
      }
    } catch {
      errors.portfolioUrl = 'Please enter a valid URL.';
    }
  }
  if (input.note.trim().length < 10) {
    errors.note = 'Please include a short note about your work.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function containsAnyDash(text: string): boolean {
  return /[-–—]/.test(text);
}
