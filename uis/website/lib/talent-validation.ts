export const COMMENTS_MAX_LENGTH = 500;

export const COUNTRY_OPTIONS = ["España", "Estados Unidos", "Otro"] as const;
export const SECTOR_OPTIONS = ["Tecnología", "Retail", "Servicios Financieros", "Consultoría", "Otro"] as const;
export const ENGLISH_LEVEL_OPTIONS = ["Básico", "Intermedio", "Avanzado", "Nativo"] as const;
export const AVAILABILITY_OPTIONS = ["Inmediata", "1 mes", "2-3 meses", "Solo explorando"] as const;

export type TalentFormValues = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  yearsExperience: string;
  sector: string;
  englishLevel: string;
  availability: string;
  linkedin: string;
  comments: string;
  dataConsent: boolean;
};

export type TalentFormField = keyof TalentFormValues;
export type TalentFormErrors = Partial<Record<TalentFormField, string>>;

export const EMPTY_TALENT_FORM: TalentFormValues = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  yearsExperience: "",
  sector: "",
  englishLevel: "",
  availability: "",
  linkedin: "",
  comments: "",
  dataConsent: false,
};

export const TALENT_FORM_MESSAGES = {
  fullName: "El nombre debe contener al menos nombre y apellido",
  email: "Ingresa un email válido (ejemplo: nombre@empresa.com)",
  phone: "El teléfono debe incluir código de país (ejemplo: +34 612 345 678)",
  country: "Selecciona tu país de residencia",
  yearsExperience: "Los años de experiencia deben estar entre 0 y 50",
  sector: "Selecciona el sector de tu interés",
  englishLevel: "Indica tu nivel de inglés",
  availability: "Selecciona tu disponibilidad",
  linkedin: "Si incluyes LinkedIn, debe ser una URL válida",
  comments: (remaining: number) =>
    `Los comentarios no pueden exceder ${COMMENTS_MAX_LENGTH} caracteres (quedan ${remaining})`,
  dataConsent: "Debes aceptar la política de tratamiento de datos para continuar",
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// "+" seguido del código de país (1-3 dígitos) y al menos 7 dígitos, con espacios o guiones opcionales.
const PHONE_PATTERN = /^\+\d{1,3}(?:[ -]?\d){7,}$/;

export function isValidFullName(value: string): boolean {
  return value.trim().split(/\s+/).filter(Boolean).length >= 2;
}

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  return PHONE_PATTERN.test(value.trim());
}

export function isValidYearsExperience(value: string): boolean {
  const raw = value.trim();
  if (raw === "") return false;
  const years = Number(raw);
  return Number.isFinite(years) && years >= 0 && years <= 50;
}

export function isValidLinkedinUrl(value: string): boolean {
  const raw = value.trim();
  if (!/^https?:\/\//i.test(raw)) return false;
  try {
    new URL(raw);
    return true;
  } catch {
    return false;
  }
}

export function validateTalentForm(values: TalentFormValues): TalentFormErrors {
  const errors: TalentFormErrors = {};

  if (!isValidFullName(values.fullName)) errors.fullName = TALENT_FORM_MESSAGES.fullName;
  if (!isValidEmail(values.email)) errors.email = TALENT_FORM_MESSAGES.email;
  if (!isValidPhone(values.phone)) errors.phone = TALENT_FORM_MESSAGES.phone;
  if (!(COUNTRY_OPTIONS as readonly string[]).includes(values.country)) errors.country = TALENT_FORM_MESSAGES.country;
  if (!isValidYearsExperience(values.yearsExperience)) errors.yearsExperience = TALENT_FORM_MESSAGES.yearsExperience;
  if (!(SECTOR_OPTIONS as readonly string[]).includes(values.sector)) errors.sector = TALENT_FORM_MESSAGES.sector;
  if (!(ENGLISH_LEVEL_OPTIONS as readonly string[]).includes(values.englishLevel)) {
    errors.englishLevel = TALENT_FORM_MESSAGES.englishLevel;
  }
  if (!(AVAILABILITY_OPTIONS as readonly string[]).includes(values.availability)) {
    errors.availability = TALENT_FORM_MESSAGES.availability;
  }
  if (values.linkedin.trim() !== "" && !isValidLinkedinUrl(values.linkedin)) {
    errors.linkedin = TALENT_FORM_MESSAGES.linkedin;
  }
  if (values.comments.length > COMMENTS_MAX_LENGTH) {
    errors.comments = TALENT_FORM_MESSAGES.comments(Math.max(0, COMMENTS_MAX_LENGTH - values.comments.length));
  }
  if (!values.dataConsent) errors.dataConsent = TALENT_FORM_MESSAGES.dataConsent;

  return errors;
}
