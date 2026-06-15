import { z } from 'zod'

const phoneRegex = /^[+]?[\d\s()-]{7,20}$/

type FormT = (key: string) => string

export function createPetTypes(t: FormT) {
  return [
    { value: 'dog', label: t('forms.appointment.petTypes.dog') },
    { value: 'cat', label: t('forms.appointment.petTypes.cat') },
    { value: 'rabbit', label: t('forms.appointment.petTypes.rabbit') },
    { value: 'bird', label: t('forms.appointment.petTypes.bird') },
    { value: 'reptile', label: t('forms.appointment.petTypes.reptile') },
    { value: 'other', label: t('forms.appointment.petTypes.other') },
  ] as const
}

export function createTimeSlots(t: FormT) {
  return [
    { value: 'morning', label: t('forms.appointment.timeSlots.morning') },
    { value: 'afternoon', label: t('forms.appointment.timeSlots.afternoon') },
    { value: 'evening', label: t('forms.appointment.timeSlots.evening') },
  ] as const
}

export function createContactReasons(t: FormT) {
  return [
    { value: 'general', label: t('forms.contact.reasons.general') },
    { value: 'appointment', label: t('forms.contact.reasons.appointment') },
    { value: 'billing', label: t('forms.contact.reasons.billing') },
    { value: 'records', label: t('forms.contact.reasons.records') },
    { value: 'feedback', label: t('forms.contact.reasons.feedback') },
  ] as const
}

export function createClinicOptions(t: FormT) {
  return [
    { value: 'nogradi-17', label: t('forms.appointment.clinics.nogradi17') },
    { value: 'nogradi-22', label: t('forms.appointment.clinics.nogradi22') },
    { value: 'lehel-20', label: t('forms.appointment.clinics.lehel20') },
  ] as const
}

export function createVisitedBeforeOptions(t: FormT) {
  return [
    { value: 'yes', label: t('forms.appointment.visited.yes') },
    { value: 'no', label: t('forms.appointment.visited.no') },
  ] as const
}

export function createAppointmentSchema(t: FormT) {
  return z.object({
    ownerName: z
      .string()
      .trim()
      .min(2, t('forms.appointment.validation.ownerName'))
      .max(80, t('forms.appointment.validation.ownerNameLong')),
    email: z
      .string()
      .trim()
      .min(1, t('forms.appointment.validation.emailRequired'))
      .email(t('forms.appointment.validation.emailInvalid')),
    phone: z
      .string()
      .trim()
      .min(1, t('forms.appointment.validation.phoneRequired'))
      .regex(phoneRegex, t('forms.appointment.validation.phoneInvalid')),
    visitedBefore: z.enum(['yes', 'no'], {
      message: t('forms.appointment.validation.visitedBefore'),
    }),
    petName: z
      .string()
      .trim()
      .min(1, t('forms.appointment.validation.petName'))
      .max(60),
    petType: z.enum(['dog', 'cat', 'rabbit', 'bird', 'reptile', 'other'], {
      message: t('forms.appointment.validation.petType'),
    }),
    petBreed: z
      .string()
      .trim()
      .min(1, t('forms.appointment.validation.petBreed'))
      .max(80),
    petAge: z
      .string()
      .trim()
      .min(1, t('forms.appointment.validation.petAge'))
      .max(40),
    clinic: z.enum(['nogradi-17', 'nogradi-22', 'lehel-20'], {
      message: t('forms.appointment.validation.clinic'),
    }),
    service: z.string().min(1, t('forms.appointment.validation.service')),
    preferredDate: z
      .string()
      .min(1, t('forms.appointment.validation.preferredDate'))
      .refine((value) => {
        const selected = new Date(value)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        return selected >= today
      }, t('forms.appointment.validation.preferredDatePast')),
    preferredTime: z.enum(['morning', 'afternoon', 'evening'], {
      message: t('forms.appointment.validation.preferredTime'),
    }),
    notes: z
      .string()
      .trim()
      .max(800, t('forms.appointment.validation.notesLong'))
      .optional(),
    consent: z.literal(true, {
      message: t('forms.appointment.validation.consent'),
    }),
  })
}

export type AppointmentFormValues = z.infer<
  ReturnType<typeof createAppointmentSchema>
>

export function createContactSchema(t: FormT) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, t('forms.appointment.validation.name'))
      .max(80),
    email: z
      .string()
      .trim()
      .min(1, t('forms.appointment.validation.emailRequired'))
      .email(t('forms.appointment.validation.emailInvalid')),
    phone: z
      .string()
      .trim()
      .regex(phoneRegex, t('forms.appointment.validation.phoneInvalid'))
      .or(z.literal(''))
      .optional(),
    reason: z.enum(
      ['general', 'appointment', 'billing', 'records', 'feedback'],
      { message: t('forms.appointment.validation.reason') },
    ),
    message: z
      .string()
      .trim()
      .min(10, t('forms.appointment.validation.messageMin'))
      .max(1000, t('forms.appointment.validation.messageMax')),
  })
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>

/** @deprecated Use createPetTypes with useI18n().t */
export const petTypes = createPetTypes((k) => k)
/** @deprecated Use createTimeSlots with useI18n().t */
export const timeSlots = createTimeSlots((k) => k)
/** @deprecated Use createContactReasons with useI18n().t */
export const contactReasons = createContactReasons((k) => k)
/** @deprecated Use createClinicOptions with useI18n().t */
export const clinicOptions = createClinicOptions((k) => k)
/** @deprecated Use createVisitedBeforeOptions with useI18n().t */
export const visitedBeforeOptions = createVisitedBeforeOptions((k) => k)
/** @deprecated Use createAppointmentSchema with useI18n().t */
export const appointmentSchema = createAppointmentSchema((k) => k)
/** @deprecated Use createContactSchema with useI18n().t */
export const contactSchema = createContactSchema((k) => k)
