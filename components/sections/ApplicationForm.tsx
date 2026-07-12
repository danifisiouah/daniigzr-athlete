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
  phone: '',
  age: '',
  location: '',
  runnerType: '',
  mainGoal: '',
  availableDays: '',
  injuryHistory: '',
  desiredOutcome: '',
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
  if (!values.phone.trim()) errors.phone = 'Indica un número de teléfono.';

  const ageNumber = Number(values.age);
  if (!values.age.trim()) {
    errors.age = 'Indica tu edad.';
  } else if (Number.isNaN(ageNumber) || ageNumber < 10 || ageNumber > 100) {
    errors.age = 'Introduce una edad válida.';
  }

  if (!values.location.trim()) errors.location = 'Indica tu ciudad o país.';
  if (!values.runnerType) errors.runnerType = 'Selecciona una opción.';
  if (!values.mainGoal.trim()) errors.mainGoal = 'Cuéntanos tu objetivo principal.';
  if (!values.availableDays.trim()) errors.availableDays = 'Indica tus días disponibles.';
  if (!values.desiredOutcome.trim()) errors.desiredOutcome = 'Cuéntanos qué te gustaría conseguir.';
  if (!values.discoverySource) errors.discoverySource = 'Selecciona una opción.';
  if (!values.privacyAccepted) errors.privacyAccepted = 'Debes aceptar la política de privacidad.';

  return errors;
}

const inputClasses =
  'w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent';

const labelClasses = 'mb-1.5 block text-sm font-medium text-foreground';

/**
 * Sección 11 — Formulario de solicitud.
 *
 * El envío pasa por lib/submit-application.ts, que actualmente NO está
 * conectado a ningún backend (ver comentarios en ese archivo). El estado de
 * éxito que se muestra aquí refleja únicamente que el formulario es válido y
 * la función de envío se ha ejecutado sin errores — no que los datos se
 * hayan guardado en una base de datos real.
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

        <div>
          <label htmlFor="phone" className={labelClasses}>
            Número de teléfono
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClasses}
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="age" className={labelClasses}>
            Edad
          </label>
          <input
            id="age"
            name="age"
            type="number"
            min={10}
            max={100}
            className={inputClasses}
            value={values.age}
            onChange={(e) => updateField('age', e.target.value)}
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? 'age-error' : undefined}
          />
          {errors.age && (
            <p id="age-error" className="mt-1.5 text-xs text-red-600">
              {errors.age}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="location" className={labelClasses}>
            Ciudad o país
          </label>
          <input
            id="location"
            name="location"
            type="text"
            autoComplete="address-level2"
            className={inputClasses}
            value={values.location}
            onChange={(e) => updateField('location', e.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'location-error' : undefined}
          />
          {errors.location && (
            <p id="location-error" className="mt-1.5 text-xs text-red-600">
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="runnerType" className={labelClasses}>
            Tipo de corredor
          </label>
          <select
            id="runnerType"
            name="runnerType"
            className={inputClasses}
            value={values.runnerType}
            onChange={(e) => updateField('runnerType', e.target.value)}
            aria-invalid={Boolean(errors.runnerType)}
            aria-describedby={errors.runnerType ? 'runnerType-error' : undefined}
          >
            <option value="">Selecciona una opción</option>
            {applicationFormSection.runnerTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.runnerType && (
            <p id="runnerType-error" className="mt-1.5 text-xs text-red-600">
              {errors.runnerType}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="mainGoal" className={labelClasses}>
            Objetivo principal
          </label>
          <input
            id="mainGoal"
            name="mainGoal"
            type="text"
            placeholder="Ej. terminar mi primera media maratón"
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
          <label htmlFor="availableDays" className={labelClasses}>
            Días disponibles para entrenar
          </label>
          <input
            id="availableDays"
            name="availableDays"
            type="text"
            placeholder="Ej. lunes, miércoles y sábado por la mañana"
            className={inputClasses}
            value={values.availableDays}
            onChange={(e) => updateField('availableDays', e.target.value)}
            aria-invalid={Boolean(errors.availableDays)}
            aria-describedby={errors.availableDays ? 'availableDays-error' : undefined}
          />
          {errors.availableDays && (
            <p id="availableDays-error" className="mt-1.5 text-xs text-red-600">
              {errors.availableDays}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="injuryHistory" className={labelClasses}>
            Historial breve de lesiones o molestias{' '}
            <span className="font-normal text-muted-foreground">(opcional)</span>
          </label>
          <textarea
            id="injuryHistory"
            name="injuryHistory"
            rows={3}
            className={inputClasses}
            value={values.injuryHistory}
            onChange={(e) => updateField('injuryHistory', e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="desiredOutcome" className={labelClasses}>
            Qué te gustaría conseguir con la asesoría
          </label>
          <textarea
            id="desiredOutcome"
            name="desiredOutcome"
            rows={3}
            className={inputClasses}
            value={values.desiredOutcome}
            onChange={(e) => updateField('desiredOutcome', e.target.value)}
            aria-invalid={Boolean(errors.desiredOutcome)}
            aria-describedby={errors.desiredOutcome ? 'desiredOutcome-error' : undefined}
          />
          {errors.desiredOutcome && (
            <p id="desiredOutcome-error" className="mt-1.5 text-xs text-red-600">
              {errors.desiredOutcome}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="discoverySource" className={labelClasses}>
            Cómo me has conocido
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
