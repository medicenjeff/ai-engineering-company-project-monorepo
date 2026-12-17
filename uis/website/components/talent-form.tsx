"use client";

import { useId, useState, type ChangeEvent, type FormEvent } from "react";
import {
  AVAILABILITY_OPTIONS,
  COMMENTS_MAX_LENGTH,
  COUNTRY_OPTIONS,
  EMPTY_TALENT_FORM,
  ENGLISH_LEVEL_OPTIONS,
  SECTOR_OPTIONS,
  validateTalentForm,
  type TalentFormErrors,
  type TalentFormField,
  type TalentFormValues,
} from "@/lib/talent-validation";

export default function TalentForm() {
  const [values, setValues] = useState<TalentFormValues>(EMPTY_TALENT_FORM);
  const [errors, setErrors] = useState<TalentFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();

  function updateField<K extends TalentFormField>(field: K, value: TalentFormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleTextChange(field: Exclude<TalentFormField, "dataConsent">) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      updateField(field, event.target.value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateTalentForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      // Envío simulado: no hay backend de captación todavía.
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <section aria-live="polite" className="rounded-lg border border-teal-200 bg-teal-50 p-8">
        <h2 className="text-2xl font-bold text-teal-900">¡Gracias por tu interés en Nexova!</h2>
        <p className="mt-4 text-slate-700">
          Hemos recibido tu información. Nuestro equipo de selección la revisará y te contactaremos en caso de que tu perfil
          encaje con alguna de nuestras oportunidades actuales o futuras.
        </p>
        <p className="mt-4 text-slate-700">
          Mientras tanto, síguenos en{" "}
          <a className="font-medium text-teal-700 underline" href="https://linkedin.com/company/nexova" rel="noopener noreferrer" target="_blank">
            LinkedIn
          </a>{" "}
          para estar al día de nuestras vacantes y contenido sobre desarrollo profesional.
        </p>
      </section>
    );
  }

  const commentsRemaining = COMMENTS_MAX_LENGTH - values.comments.length;
  const fieldId = (field: TalentFormField) => `${formId}-${field}`;
  const errorId = (field: TalentFormField) => `${fieldId(field)}-error`;

  function fieldError(field: TalentFormField) {
    const message = errors[field];
    return message ? (
      <p id={errorId(field)} className="mt-1 text-sm text-red-600">
        {message}
      </p>
    ) : null;
  }

  const inputClass = (field: TalentFormField) =>
    `mt-1 block w-full rounded-md border bg-white px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-700 ${
      errors[field] ? "border-red-500" : "border-slate-300"
    }`;

  const describedBy = (field: TalentFormField) => (errors[field] ? errorId(field) : undefined);

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-6" aria-label="Registro de talento">
      <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        ¿Eres una empresa buscando talento? Escríbenos a <a className="font-semibold underline" href="mailto:contacto@nexova.com">contacto@nexova.com</a>
      </p>

      <div>
        <label htmlFor={fieldId("fullName")} className="block text-sm font-medium text-slate-700">
          Nombre completo <span aria-hidden="true">*</span>
        </label>
        <input
          id={fieldId("fullName")}
          name="fullName"
          type="text"
          autoComplete="name"
          required
          value={values.fullName}
          onChange={handleTextChange("fullName")}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={describedBy("fullName")}
          className={inputClass("fullName")}
        />
        {fieldError("fullName")}
      </div>

      <div>
        <label htmlFor={fieldId("email")} className="block text-sm font-medium text-slate-700">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id={fieldId("email")}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={handleTextChange("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("email")}
          className={inputClass("email")}
        />
        {fieldError("email")}
      </div>

      <div>
        <label htmlFor={fieldId("phone")} className="block text-sm font-medium text-slate-700">
          Teléfono <span aria-hidden="true">*</span>
        </label>
        <input
          id={fieldId("phone")}
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          placeholder="+34 612 345 678"
          value={values.phone}
          onChange={handleTextChange("phone")}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={describedBy("phone")}
          className={inputClass("phone")}
        />
        {fieldError("phone")}
      </div>

      <div>
        <label htmlFor={fieldId("country")} className="block text-sm font-medium text-slate-700">
          País de residencia <span aria-hidden="true">*</span>
        </label>
        <select
          id={fieldId("country")}
          name="country"
          required
          value={values.country}
          onChange={handleTextChange("country")}
          aria-invalid={Boolean(errors.country)}
          aria-describedby={describedBy("country")}
          className={inputClass("country")}
        >
          <option value="">Selecciona un país</option>
          {COUNTRY_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {fieldError("country")}
      </div>

      <div>
        <label htmlFor={fieldId("yearsExperience")} className="block text-sm font-medium text-slate-700">
          Años de experiencia <span aria-hidden="true">*</span>
        </label>
        <input
          id={fieldId("yearsExperience")}
          name="yearsExperience"
          type="number"
          min={0}
          max={50}
          step="any"
          required
          value={values.yearsExperience}
          onChange={handleTextChange("yearsExperience")}
          aria-invalid={Boolean(errors.yearsExperience)}
          aria-describedby={describedBy("yearsExperience")}
          className={inputClass("yearsExperience")}
        />
        {fieldError("yearsExperience")}
      </div>

      <div>
        <label htmlFor={fieldId("sector")} className="block text-sm font-medium text-slate-700">
          Sector de interés <span aria-hidden="true">*</span>
        </label>
        <select
          id={fieldId("sector")}
          name="sector"
          required
          value={values.sector}
          onChange={handleTextChange("sector")}
          aria-invalid={Boolean(errors.sector)}
          aria-describedby={describedBy("sector")}
          className={inputClass("sector")}
        >
          <option value="">Selecciona un sector</option>
          {SECTOR_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {fieldError("sector")}
      </div>

      <div>
        <label htmlFor={fieldId("englishLevel")} className="block text-sm font-medium text-slate-700">
          Nivel de inglés <span aria-hidden="true">*</span>
        </label>
        <select
          id={fieldId("englishLevel")}
          name="englishLevel"
          required
          value={values.englishLevel}
          onChange={handleTextChange("englishLevel")}
          aria-invalid={Boolean(errors.englishLevel)}
          aria-describedby={describedBy("englishLevel")}
          className={inputClass("englishLevel")}
        >
          <option value="">Selecciona tu nivel</option>
          {ENGLISH_LEVEL_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {fieldError("englishLevel")}
      </div>

      <fieldset aria-describedby={describedBy("availability")}>
        <legend className="text-sm font-medium text-slate-700">
          Disponibilidad <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2 space-y-2">
          {AVAILABILITY_OPTIONS.map((option) => (
            <label key={option} className="flex items-center gap-2 text-slate-700">
              <input
                type="radio"
                name="availability"
                value={option}
                checked={values.availability === option}
                onChange={handleTextChange("availability")}
                className="h-4 w-4 accent-teal-700"
              />
              {option}
            </label>
          ))}
        </div>
        {fieldError("availability")}
      </fieldset>

      <div>
        <label htmlFor={fieldId("linkedin")} className="block text-sm font-medium text-slate-700">
          LinkedIn (URL del perfil)
        </label>
        <input
          id={fieldId("linkedin")}
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/in/tu-perfil"
          value={values.linkedin}
          onChange={handleTextChange("linkedin")}
          aria-invalid={Boolean(errors.linkedin)}
          aria-describedby={describedBy("linkedin")}
          className={inputClass("linkedin")}
        />
        {fieldError("linkedin")}
      </div>

      <div>
        <label htmlFor={fieldId("comments")} className="block text-sm font-medium text-slate-700">
          Comentarios adicionales
        </label>
        <textarea
          id={fieldId("comments")}
          name="comments"
          rows={4}
          value={values.comments}
          onChange={handleTextChange("comments")}
          aria-invalid={Boolean(errors.comments)}
          aria-describedby={`${fieldId("comments")}-counter ${describedBy("comments") ?? ""}`.trim()}
          className={inputClass("comments")}
        />
        <p id={`${fieldId("comments")}-counter`} className="mt-1 text-right text-sm text-slate-500">
          {Math.max(0, commentsRemaining)} caracteres restantes
        </p>
        {fieldError("comments")}
      </div>

      <div>
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            name="dataConsent"
            required
            checked={values.dataConsent}
            onChange={(event) => updateField("dataConsent", event.target.checked)}
            aria-invalid={Boolean(errors.dataConsent)}
            aria-describedby={describedBy("dataConsent")}
            className="mt-1 h-4 w-4 accent-teal-700"
          />
          <span>
            Acepto la política de tratamiento de datos <span aria-hidden="true">*</span>
          </span>
        </label>
        {fieldError("dataConsent")}
      </div>

      <button
        type="submit"
        className="rounded-md bg-teal-700 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        Enviar registro
      </button>
    </form>
  );
}
