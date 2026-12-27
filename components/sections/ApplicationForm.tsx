'use client';

import { FormEvent, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { applicationFormSection, siteConfig } from '@/content/landing';
import { submitApplication, type ApplicationFormData } from '@/lib/submit-application';
import { trackEvent } from '@/lib/analytics';

type FormState = ApplicationFormData;

const initialState: FormState = {
  name: '',
  email: '',
  instagram: '',
  mainGoal: '',
  blocker: '',
  availableDays: '',
  plan: '',
  discoverySource: '',
  privacyAccepted: false,
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) errors.name = 'Indica tu nombre.';
  if (!values.email.trim()) {
    errors.email = 'Indica tu correo electrónico.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Introduce un correo electrónico válido.';
  }
  if (!values.mainGoal.trim()) errors.mainGoal = 'Cuéntame tu objetivo.';
  if (!values.blocker) errors.blocker = 'Selecciona una opción.';
  if (!values.availableDays) errors.availableDays = 'Selecciona una opción.';
  if (!values.plan) errors.plan = 'Selecciona una opción.';
  if (!values.discoverySource) errors.discoverySource = 'Selecciona una opción.';
  if (!values.privacyAccepted) errors.privacyAccepted = 'Debes aceptar la política de privacidad.';

  return errors;
}

const inputClasses =
  'w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent';

const labelClasses = 'mb-1.5 block text-sm font-medium text-foreground';

/**
 * Sección 11 — Formulario de solicitud (versión corta, sin datos de salud).
 * El historial de lesiones, la edad y el teléfono se piden en la evaluación
 * inicial, después de contratar. El envío pasa por lib/submit-application.ts.
 */
export function ApplicationForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    setStatus('submitting');

    try {
      const result = await submitApplication(values);
      if (result.success) {
        setStatus('success');
        trackEvent('application_submitted');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-card border border-accent/30 bg-accent-soft p-8 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden="true" />
        <p className="text-lg font-medium text-foreground">{applicationFormSection.successMessage}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="mx-auto max-w-2xl">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Nombre
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className={inputClasses}
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputClasses}
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="instagram" className={labelClasses}>
            Usuario de Instagram{' '}
            <span className="font-normal text-muted-foreground">(opcional)</span>
          </label>
          <input
            id="instagram"
            name="instagram"
            type="text"
            placeholder="@tuusuario"
            className={inputClasses}
            value={values.instagram}
            onChange={(e) => updateField('instagram', e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="mainGoal" className={labelClasses}>
            ¿Cuál es tu objetivo?
          </label>
          <input
            id="mainGoal"
            name="mainGoal"
            type="text"
            placeholder="Ej. volver a correr una media maratón en primavera"
            className={inputClasses}
            value={values.mainGoal}
            onChange={(e) => updateField('mainGoal', e.target.value)}
            aria-invalid={Boolean(errors.mainGoal)}
            aria-describedby={errors.mainGoal ? 'mainGoal-error' : undefined}
          />
          {errors.mainGoal && (
            <p id="mainGoal-error" className="mt-1.5 text-xs text-red-600">
              {errors.mainGoal}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="blocker" className={labelClasses}>
            ¿Qué te está frenando ahora mismo?
          </label>
          <select
            id="blocker"
            name="blocker"
            className={inputClasses}
            value={values.blocker}
            onChange={(e) => updateField('blocker', e.target.value)}
            aria-invalid={Boolean(errors.blocker)}
            aria-describedby={errors.blocker ? 'blocker-error' : undefined}
          >
            <option value="">Selecciona una opción</option>
            {applicationFormSection.blockerOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.blocker && (
            <p id="blocker-error" className="mt-1.5 text-xs text-red-600">
              {errors.blocker}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="availableDays" className={labelClasses}>
            ¿Cuántos días puedes entrenar a la semana?
          </label>
          <select
            id="availableDays"
            name="availableDays"
            className={inputClasses}
            value={values.availableDays}
            onChange={(e) => updateField('availableDays', e.target.value)}
            aria-invalid={Boolean(errors.availableDays)}
            aria-describedby={errors.availableDays ? 'availableDays-error' : undefined}
          >
            <option value="">Selecciona una opción</option>
            {applicationFormSection.daysOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.availableDays && (
            <p id="availableDays-error" className="mt-1.5 text-xs text-red-600">
              {errors.availableDays}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="plan" className={labelClasses}>
            ¿Qué plan te interesa?
          </label>
          <select
            id="plan"
            name="plan"
            className={inputClasses}
            value={values.plan}
            onChange={(e) => updateField('plan', e.target.value)}
            aria-invalid={Boolean(errors.plan)}
            aria-describedby={errors.plan ? 'plan-error' : undefined}
          >
            <option value="">Selecciona una opción</option>
            {applicationFormSection.planOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.plan && (
            <p id="plan-error" className="mt-1.5 text-xs text-red-600">
              {errors.plan}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="discoverySource" className={labelClasses}>
            ¿Dónde me has conocido?
          </label>
          <select
            id="discoverySource"
            name="discoverySource"
            className={inputClasses}
            value={values.discoverySource}
            onChange={(e) => updateField('discoverySource', e.target.value)}
            aria-invalid={Boolean(errors.discoverySource)}
            aria-describedby={errors.discoverySource ? 'discoverySource-error' : undefined}
          >
            <option value="">Selecciona una opción</option>
            {applicationFormSection.discoveryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.discoverySource && (
            <p id="discoverySource-error" className="mt-1.5 text-xs text-red-600">
              {errors.discoverySource}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id="privacyAccepted"
          name="privacyAccepted"
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 rounded border-border text-accent focus-visible:outline-accent"
          checked={values.privacyAccepted}
          onChange={(e) => updateField('privacyAccepted', e.target.checked)}
          aria-invalid={Boolean(errors.privacyAccepted)}
          aria-describedby={errors.privacyAccepted ? 'privacyAccepted-error' : undefined}
        />
        <label htmlFor="privacyAccepted" className="text-sm leading-relaxed text-muted-foreground">
          He leído y acepto la{' '}
          <a href="/privacidad-datos" className="font-medium text-foreground underline underline-offset-2">
            política de privacidad
          </a>{' '}
          y consiento que {siteConfig.professionalName} trate mis datos para gestionar mi solicitud.
        </label>
      </div>
      {errors.privacyAccepted && (
        <p id="privacyAccepted-error" className="mt-1.5 text-xs text-red-600">
          {errors.privacyAccepted}
        </p>
      )}

      <PrimaryButton type="submit" className="mt-8 w-full sm:w-auto" disabled={status === 'submitting'}>
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Enviando…
          </>
        ) : (
          applicationFormSection.submitLabel
        )}
      </PrimaryButton>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          No se ha podido enviar la solicitud. Inténtalo de nuevo o escribe a{' '}
          {siteConfig.contactEmail}.
        </p>
      )}
    </form>
  );
}
