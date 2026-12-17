import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EMPTY_TALENT_FORM, TALENT_FORM_MESSAGES, validateTalentForm, type TalentFormValues } from "./talent-validation.ts";

const validValues: TalentFormValues = {
  ...EMPTY_TALENT_FORM,
  fullName: "Ana García",
  email: "ana@dominio.com",
  phone: "+34 612 345 678",
  country: "España",
  yearsExperience: "5",
  sector: "Tecnología",
  englishLevel: "Avanzado",
  availability: "1 mes",
  dataConsent: true,
};

describe("validateTalentForm", () => {
  it("accepts a complete form and leaves optional fields empty", () => {
    assert.deepEqual(validateTalentForm(validValues), {});
  });

  it("requires full name with at least two words", () => {
    assert.equal(validateTalentForm({ ...validValues, fullName: "Ana" }).fullName, TALENT_FORM_MESSAGES.fullName);
  });

  it("rejects phones without a leading country code", () => {
    assert.equal(validateTalentForm({ ...validValues, phone: "612 345 678" }).phone, TALENT_FORM_MESSAGES.phone);
  });

  it("limits years of experience to the 0-50 range", () => {
    assert.equal(validateTalentForm({ ...validValues, yearsExperience: "-1" }).yearsExperience, TALENT_FORM_MESSAGES.yearsExperience);
    assert.equal(validateTalentForm({ ...validValues, yearsExperience: "51" }).yearsExperience, TALENT_FORM_MESSAGES.yearsExperience);
    assert.equal(validateTalentForm({ ...validValues, yearsExperience: "0" }).yearsExperience, undefined);
  });

  it("validates LinkedIn only when provided and requires http(s)", () => {
    assert.equal(validateTalentForm({ ...validValues, linkedin: "linkedin.com/in/ana" }).linkedin, TALENT_FORM_MESSAGES.linkedin);
    assert.equal(validateTalentForm({ ...validValues, linkedin: "https://linkedin.com/in/ana" }).linkedin, undefined);
  });

  it("reports the remaining characters for comments over 500", () => {
    assert.equal(validateTalentForm({ ...validValues, comments: "a".repeat(501) }).comments, TALENT_FORM_MESSAGES.comments(0));
    assert.equal(validateTalentForm({ ...validValues, comments: "a".repeat(500) }).comments, undefined);
  });

  it("requires the data policy checkbox", () => {
    assert.equal(validateTalentForm({ ...validValues, dataConsent: false }).dataConsent, TALENT_FORM_MESSAGES.dataConsent);
  });
});
