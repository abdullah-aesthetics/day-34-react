import type { ContactErrors, ContactValues } from "../types/landing.ts";

// A reasonable email check: something@something.something (no spaces)
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

// Returns an object with one message per invalid field.
// An empty object means the form is valid.
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (values.name.trim() === "") {
    errors.name = "Please enter your full name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Your name must be at least 2 characters.";
  }

  if (values.email.trim() === "") {
    errors.email = "Please enter your email address.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email, like name@example.com.";
  }

  if (values.subject.trim() === "") {
    errors.subject = "Please enter a subject.";
  }

  if (values.message.trim() === "") {
    errors.message = "Please write a message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Your message must be at least 10 characters.";
  }

  return errors;
}
