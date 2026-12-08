export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = "Please enter your name.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (trimmedName.length > 80) {
    errors.name = "Name must be under 80 characters.";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  const trimmedSubject = values.subject.trim();
  if (!trimmedSubject) {
    errors.subject = "Please enter a subject.";
  } else if (trimmedSubject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  } else if (trimmedSubject.length > 120) {
    errors.subject = "Subject must be under 120 characters.";
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = "Please enter your message.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (trimmedMessage.length > 2000) {
    errors.message = "Message must be under 2000 characters.";
  }

  return errors;
}

export function getContactEndpoint(): string {
  return process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() ?? "";
}
