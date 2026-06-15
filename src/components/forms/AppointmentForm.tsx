import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import { Input, Select, Textarea } from '@/components/ui/FormField'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import {
  createAppointmentSchema,
  createClinicOptions,
  createPetTypes,
  createTimeSlots,
  createVisitedBeforeOptions,
  type AppointmentFormValues,
} from '@/lib/schemas'
import { services as netvetServices } from '@/data/netvet'
import { siteConfig } from '@/config/site'
import {
  buildAppointmentMailto,
  getAppointmentEmail,
} from '@/lib/appointmentRouting'
import { openMailto } from '@/lib/openMailto'
import { useI18n } from '@/i18n/useI18n'

const todayIso = () => new Date().toISOString().split('T')[0]

export function AppointmentForm() {
  const { t, nt, path } = useI18n()
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [searchParams] = useSearchParams()

  const appointmentSchema = useMemo(() => createAppointmentSchema(t), [t])
  const clinicOptions = useMemo(() => createClinicOptions(t), [t])
  const petTypes = useMemo(() => createPetTypes(t), [t])
  const timeSlots = useMemo(() => createTimeSlots(t), [t])
  const visitedBeforeOptions = useMemo(() => createVisitedBeforeOptions(t), [t])
  const serviceOptions = useMemo(
    () =>
      netvetServices.map((service) => ({
        value: service.slug,
        label: nt(service.name),
      })),
    [nt],
  )

  const validClinics = useMemo(
    () => new Set(clinicOptions.map((c) => c.value)),
    [clinicOptions],
  )

  const requestedService = searchParams.get('service')
  const requestedClinic = searchParams.get('clinic')

  const presetService = netvetServices.some((s) => s.slug === requestedService)
    ? (requestedService as string)
    : undefined

  const presetClinic =
    requestedClinic && validClinics.has(requestedClinic as AppointmentFormValues['clinic'])
      ? (requestedClinic as AppointmentFormValues['clinic'])
      : undefined

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    mode: 'onTouched',
    defaultValues: {
      ...(presetService ? { service: presetService } : {}),
      ...(presetClinic ? { clinic: presetClinic } : {}),
    },
  })

  const selectedClinic = watch('clinic')
  const selectedService = watch('service')
  const routingEmail = getAppointmentEmail(selectedClinic, selectedService)

  const onSubmit = async (data: AppointmentFormValues) => {
    setSubmitError(null)
    await new Promise((resolve) => setTimeout(resolve, 300))

    const labels = {
      service: serviceOptions.find((s) => s.value === data.service)?.label,
      clinic: clinicOptions.find((c) => c.value === data.clinic)?.label,
      petType: petTypes.find((p) => p.value === data.petType)?.label,
      visitedBefore: visitedBeforeOptions.find((v) => v.value === data.visitedBefore)?.label,
      preferredTime: timeSlots.find((slot) => slot.value === data.preferredTime)?.label,
    }
    const mailto = buildAppointmentMailto(data, t, labels)
    const opened = openMailto(mailto)

    if (!opened) {
      setSubmitError(
        t('forms.appointment.submitError', {
          email: getAppointmentEmail(data.clinic, data.service),
        }),
      )
      return
    }

    setSubmitted(true)
    reset()
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-parchment-200 bg-parchment-50 p-10 text-center"
        role="status"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center border border-heritage-600 bg-heritage-600 text-parchment-50">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-semibold text-heritage-900">
          {t('forms.appointment.successTitle')}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-clinical-600">
          {t('forms.appointment.successBody')}
        </p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => setSubmitted(false)}
        >
          {t('forms.appointment.sendAnother')}
        </Button>
      </motion.div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="ds-form-shell"
    >
      <p className="mb-6 flex items-start gap-3 border-l-2 border-heritage-400 bg-parchment-100 px-4 py-3 text-sm text-clinical-700">
        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-heritage-600" aria-hidden="true" />
        <span>
          {t('forms.appointment.routingNote', {
            email: routingEmail || siteConfig.emails.appointments,
          })}
        </span>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          label={t('forms.appointment.clinic')}
          required
          placeholder={t('forms.appointment.clinic')}
          options={clinicOptions.map((c) => ({ value: c.value, label: c.label }))}
          error={errors.clinic?.message}
          {...register('clinic')}
        />
        <Select
          label={t('forms.appointment.visitedBefore')}
          required
          options={visitedBeforeOptions.map((o) => ({
            value: o.value,
            label: o.label,
          }))}
          error={errors.visitedBefore?.message}
          {...register('visitedBefore')}
        />
        <Input
          label={t('forms.appointment.ownerName')}
          required
          autoComplete="name"
          error={errors.ownerName?.message}
          {...register('ownerName')}
        />
        <Input
          label={t('forms.appointment.email')}
          type="email"
          required
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label={t('forms.appointment.phone')}
          type="tel"
          required
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <Input
          label={t('forms.appointment.petName')}
          required
          error={errors.petName?.message}
          {...register('petName')}
        />
        <Select
          label={t('forms.appointment.petType')}
          required
          options={petTypes.map((p) => ({ value: p.value, label: p.label }))}
          error={errors.petType?.message}
          {...register('petType')}
        />
        <Input
          label={t('forms.appointment.petBreed')}
          required
          error={errors.petBreed?.message}
          {...register('petBreed')}
        />
        <Input
          label={t('forms.appointment.petAge')}
          required
          error={errors.petAge?.message}
          {...register('petAge')}
        />
        <Select
          label={t('forms.appointment.service')}
          required
          options={serviceOptions}
          error={errors.service?.message}
          {...register('service')}
        />
        <Input
          label={t('forms.appointment.preferredDate')}
          type="date"
          required
          min={todayIso()}
          error={errors.preferredDate?.message}
          {...register('preferredDate')}
        />
        <Select
          label={t('forms.appointment.preferredTime')}
          required
          options={timeSlots.map((slot) => ({ value: slot.value, label: slot.label }))}
          error={errors.preferredTime?.message}
          {...register('preferredTime')}
        />
      </div>

      <div className="mt-5">
        <Textarea
          label={t('forms.appointment.notes')}
          rows={4}
          placeholder={t('forms.appointment.notesPlaceholder')}
          error={errors.notes?.message}
          {...register('notes')}
        />
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-clinical-600">
          <input
            type="checkbox"
            className={cn(
              'mt-0.5 h-5 w-5 rounded border-parchment-300 text-heritage-700 focus:ring-heritage-600/30',
              errors.consent && 'border-red-400',
            )}
            {...register('consent')}
          />
          <span>
            {t('forms.appointment.consent')}
            <span className="ml-0.5 text-signal-red" aria-hidden="true">
              *
            </span>
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">
            {errors.consent.message}
          </p>
        )}
      </div>

      {submitError && (
        <p role="alert" className="mt-5 text-sm font-medium text-red-600">
          {submitError}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="mt-7 w-full"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            {t('forms.appointment.sending')}
          </>
        ) : (
          t('forms.appointment.submit')
        )}
      </Button>
      <p className="mt-4 text-center text-xs text-clinical-500">
        {t('pages.home.hero.outsideHours')}{' '}
        <a
          href={siteConfig.emergencyPhoneHref}
          className="font-semibold text-signal-red underline-offset-4 hover:underline"
        >
          {t('common.onCall')}
        </a>
      </p>
      <p className="mt-2 text-center text-xs text-clinical-500">
        <Link
          to={path('contact')}
          className="font-semibold text-heritage-700 underline-offset-4 hover:underline"
        >
          {t('nav.contact')}
        </Link>
      </p>
    </form>
  )
}
